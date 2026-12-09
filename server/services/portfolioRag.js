import { getDatabase } from '../db/mongodb.js';
import {
  achievements,
  education,
  personalInfo,
  professionalExperience,
  projectsData,
  technicalSkills,
} from '../../src/data/portfolioData.js';

const EMBEDDING_MODEL = 'text-embedding-004';
const GEMINI_CHAT_MODEL = 'gemini-2.5-flash';
const GROQ_CHAT_MODEL = 'llama-3.3-70b-versatile';
const OPENAI_CHAT_MODEL = 'gpt-4o-mini';

const RATE_WINDOW_MS = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 20;
const ipBuckets = new Map();

let cachedVectorIndex = null;
let cachedEmbeddingKey = null;

/**
 * Simple in-memory rate limit guard per client IP to protect LLM quota.
 */
export function checkAskRateLimit(ipKey) {
  const now = Date.now();
  const key = ipKey || 'unknown';
  const entry = ipBuckets.get(key);

  if (!entry || now - entry.windowStart > RATE_WINDOW_MS) {
    ipBuckets.set(key, { windowStart: now, count: 1 });
    return { allowed: true };
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false };
  }

  entry.count += 1;
  return { allowed: true };
}

/**
 * Builds structured RAG documents from verified portfolio data.
 */
function buildKnowledgeChunks() {
  const chunks = [];

  chunks.push({
    id: 'profile-summary',
    title: `${personalInfo.name} — Hometown, Location & Overview`,
    text: [
      `${personalInfo.name} (${personalInfo.shortName}) is a ${personalInfo.role}.`,
      `Hometown / permanent residence: ${personalInfo.hometown || 'Karwi, Uttar Pradesh, India'}.`,
      `Current city / study & office location: ${personalInfo.location}.`,
      personalInfo.tagline,
      ...personalInfo.summary,
      `Email: ${personalInfo.email}. Secondary Email: ${personalInfo.secondaryEmail}. Phone: ${personalInfo.phone}. GitHub: ${personalInfo.socials.github}. LinkedIn: ${personalInfo.socials.linkedin}.`,
    ].join(' '),
    citation: { label: 'Contact Gaurav', targetType: 'section', targetValue: 'contact' },
  });

  professionalExperience.forEach((exp, idx) => {
    chunks.push({
      id: `experience-${idx}`,
      title: `Work Experience & Office Place — ${exp.role} at ${exp.organization}`,
      text: [
        `${exp.role} at ${exp.organization} (${exp.period}, ${exp.type}).`,
        `Office place / workplace location: ${exp.organization} office in ${exp.location}.`,
        exp.description,
        'Key contributions:',
        ...exp.contributions,
        `Technologies: ${exp.technologies.join(', ')}.`,
      ].join(' '),
      citation: { label: 'View Experience', targetType: 'section', targetValue: 'experience' },
    });
  });

  projectsData.forEach((project, idx) => {
    const archText = (project.architecture || [])
      .map((node) => `${node.title} (${node.role}): ${node.detail}`)
      .join(' ');
    chunks.push({
      id: `project-${project.id}`,
      title: `Project ${String(idx + 1).padStart(2, '0')} — ${project.title}`,
      text: [
        `${project.title} (${project.category}) — ${project.subtitle}.`,
        `Tech stack: ${project.technologies.join(', ')}.`,
        ...project.highlights,
        archText ? `Architecture: ${archText}` : '',
        `Live URL: ${project.liveUrl}. GitHub: ${project.githubUrl}.`,
      ]
        .filter(Boolean)
        .join(' '),
      citation: {
        label: `Project ${String(idx + 1).padStart(2, '0')}: ${project.title}`,
        targetType: 'project',
        targetValue: project.id,
      },
    });
  });

  chunks.push({
    id: 'skills-stack',
    title: 'Technical Skills & Stack',
    text: [
      `Languages: ${technicalSkills.languages.map((s) => `${s.name} (${s.type})`).join(', ')}.`,
      `Web & Mobile: ${technicalSkills.webAndMobile.map((s) => `${s.name} (${s.type})`).join(', ')}.`,
      `AI, Data & Automation: ${technicalSkills.aiDataAutomation.map((s) => `${s.name} (${s.type})`).join(', ')}.`,
      `Databases & Tools: ${technicalSkills.databasesAndTools.map((s) => `${s.name} (${s.type})`).join(', ')}.`,
    ].join(' '),
    citation: { label: 'Explore Skills Grid', targetType: 'section', targetValue: 'skills' },
  });

  const schoolingText = (education.schooling || [])
    .map((s) => `${s.title} (${s.status}) from ${s.school}`)
    .join('; ');

  chunks.push({
    id: 'education-schooling',
    title: 'College Education, Schooling & Hometown Background',
    text: [
      `College: ${education.degree} at ${education.institution} located in ${education.location} (${education.period}).`,
      `Coursework: ${education.coursework.join(', ')}.`,
      schoolingText
        ? `Schooling & High School Academic History (hometown schooling): ${schoolingText}.`
        : '',
      `Hometown: ${personalInfo.hometown || 'Karwi, Uttar Pradesh, India'}.`,
    ]
      .filter(Boolean)
      .join(' '),
    citation: { label: 'View About & Education', targetType: 'section', targetValue: 'about' },
  });

  chunks.push({
    id: 'achievements-awards',
    title: 'Hackathon & Coding Achievements',
    text: achievements.map((a) => `${a.title} (${a.tag}): ${a.description}`).join(' '),
    citation: { label: 'View Experience & Awards', targetType: 'section', targetValue: 'experience' },
  });

  return chunks;
}

function tokenize(text) {
  return (text || '')
    .toLowerCase()
    .replace(/[^a-z0-9+.#-]+/g, ' ')
    .split(/\s+/)
    .filter((t) => t.length > 1);
}

function lexicalScore(queryTokens, chunkText) {
  const docTokens = tokenize(chunkText);
  if (!docTokens.length || !queryTokens.length) return 0;
  const docSet = new Set(docTokens);
  let hits = 0;
  for (const token of queryTokens) {
    if (docSet.has(token)) {
      hits += 1;
    } else if (docTokens.some((dt) => dt.includes(token) || token.includes(dt))) {
      hits += 0.5;
    }
  }
  return hits / Math.sqrt(queryTokens.length * Math.max(1, docSet.size * 0.25));
}

function cosineSimilarity(a, b) {
  if (!a || !b || a.length !== b.length) return 0;
  let dot = 0;
  let normA = 0;
  let normB = 0;
  for (let i = 0; i < a.length; i += 1) {
    dot += a[i] * b[i];
    normA += a[i] * a[i];
    normB += b[i] * b[i];
  }
  const denom = Math.sqrt(normA) * Math.sqrt(normB);
  return denom ? dot / denom : 0;
}

async function fetchGeminiEmbeddings(texts, apiKey) {
  const requests = texts.map((text) => ({
    model: `models/${EMBEDDING_MODEL}`,
    content: { parts: [{ text }] },
  }));

  const res = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${EMBEDDING_MODEL}:batchEmbedContents`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({ requests }),
    }
  );

  if (!res.ok) return null;
  const data = await res.json();
  if (!Array.isArray(data.embeddings)) return null;
  return data.embeddings.map((item) => item.values);
}

async function syncChunksToVectorDb(indexedChunks) {
  try {
    const db = await getDatabase();
    const col = db.collection('portfolio_vectors');
    const ops = indexedChunks.map((chunk) => ({
      updateOne: {
        filter: { chunkId: chunk.id },
        update: {
          $set: {
            chunkId: chunk.id,
            title: chunk.title,
            text: chunk.text,
            citation: chunk.citation,
            vector: Array.isArray(chunk.vector) ? chunk.vector : null,
            updatedAt: new Date(),
          },
        },
        upsert: true,
      },
    }));
    if (ops.length > 0) {
      await col.bulkWrite(ops, { ordered: false });
    }
  } catch {
    // Graceful no-op when MongoDB URI is not configured locally
  }
}

async function retrieveTopChunks(query, geminiKey, topK = 6) {
  const chunks = buildKnowledgeChunks();
  const signature = chunks.map((c) => `${c.id}:${c.text.length}`).join('|');
  const queryTokens = tokenize(query);

  let queryVec = null;
  if (geminiKey) {
    try {
      const cacheTag = `${geminiKey}:${signature}`;
      if (!cachedVectorIndex || cachedEmbeddingKey !== cacheTag) {
        const docVectors = await fetchGeminiEmbeddings(
          chunks.map((c) => `${c.title}\n${c.text}`),
          geminiKey
        );
        if (docVectors && docVectors.length === chunks.length) {
          cachedVectorIndex = chunks.map((chunk, i) => ({
            ...chunk,
            vector: docVectors[i],
          }));
        } else {
          cachedVectorIndex = chunks;
        }
        cachedEmbeddingKey = cacheTag;
        await syncChunksToVectorDb(cachedVectorIndex);
      }

      if (cachedVectorIndex[0]?.vector) {
        const [qVec] = (await fetchGeminiEmbeddings([query], geminiKey)) || [];
        if (qVec) queryVec = qVec;
      }
    } catch {
      // Fall back smoothly to lexical RAG ranking if embedding endpoint fails
    }
  } else if (!cachedVectorIndex || cachedEmbeddingKey !== `none:${signature}`) {
    cachedVectorIndex = chunks;
    cachedEmbeddingKey = `none:${signature}`;
    await syncChunksToVectorDb(chunks);
  }

  const indexSource = cachedVectorIndex || chunks;
  const scored = indexSource.map((chunk) => {
    const lex = lexicalScore(queryTokens, `${chunk.title} ${chunk.text}`);
    const vec = queryVec && chunk.vector ? cosineSimilarity(queryVec, chunk.vector) : 0;
    const score = queryVec ? vec * 0.72 + lex * 0.28 : lex;
    return { ...chunk, score };
  });

  scored.sort((a, b) => b.score - a.score);
  return {
    chunks: scored.slice(0, topK),
    retrievalMethod: queryVec ? 'hybrid-vector' : 'bm25-lexical',
  };
}

function buildSystemPrompt(retrievedChunks) {
  const contextBlock = retrievedChunks
    .map((c, idx) => `[Source ${idx + 1}: ${c.title}]\n${c.text}`)
    .join('\n\n');

  return [
    `You are the official AI Portfolio Assistant for ${personalInfo.name} (${personalInfo.role}).`,
    'Answer visitor and recruiter questions accurately using ONLY the verified context below.',
    'Rules:',
    '- Be concise, clear, and helpful (2 to 4 crisp sentences unless bullet points are requested).',
    '- Never fabricate metrics, employers, degrees, or URLs that are not present in the context.',
    '- If asked something unrelated to Gaurav Mishra, his skills, experience, education, or projects, politely redirect to portfolio topics.',
    '',
    'VERIFIED PORTFOLIO CONTEXT:',
    contextBlock,
  ].join('\n');
}

async function callGeminiChat({ systemPrompt, history, question, apiKey }) {
  const contents = [
    ...history.map((m) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.text }],
    })),
    { role: 'user', parts: [{ text: question }] },
  ];

  const payload = JSON.stringify({
    systemInstruction: { parts: [{ text: systemPrompt }] },
    contents,
    generationConfig: {
      temperature: 0.35,
      maxOutputTokens: 320,
    },
  });

  const vertexEndpoint = `https://aiplatform.googleapis.com/v1/publishers/google/models/${GEMINI_CHAT_MODEL}:generateContent`;
  const aiStudioEndpoint = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_CHAT_MODEL}:generateContent`;
  const endpoints = apiKey.startsWith('AQ.')
    ? [vertexEndpoint, aiStudioEndpoint]
    : [aiStudioEndpoint, vertexEndpoint];

  let lastStatus = null;
  for (const url of endpoints) {
    const res = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: payload,
    });

    if (!res.ok) {
      lastStatus = res.status;
      continue;
    }

    const data = await res.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
    if (text) {
      return { answer: text, provider: 'Gemini 2.5 Flash' };
    }
  }

  throw new Error(`Gemini API responded with ${lastStatus || 'empty output'}`);
}

async function callOpenAiCompatibleChat({
  url,
  model,
  providerName,
  systemPrompt,
  history,
  question,
  apiKey,
}) {
  const messages = [
    { role: 'system', content: systemPrompt },
    ...history.map((m) => ({
      role: m.role === 'assistant' ? 'assistant' : 'user',
      content: m.text,
    })),
    { role: 'user', content: question },
  ];

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages,
      temperature: 0.35,
      max_tokens: 320,
    }),
  });

  if (!res.ok) {
    throw new Error(`${providerName} API responded with ${res.status}`);
  }

  const data = await res.json();
  const text = data?.choices?.[0]?.message?.content?.trim();
  if (!text) throw new Error(`Empty response from ${providerName} API.`);
  return { answer: text, provider: providerName };
}

/**
 * Runs hybrid RAG retrieval and synthesizes an answer using the configured LLM provider
 * (`GEMINI_API_KEY`, `GROQ_API_KEY`, or `OPENAI_API_KEY`), with grounded extractive fallback.
 */
export async function queryPortfolioAssistant({ question, history = [] }) {
  const geminiKey = process.env.GEMINI_API_KEY?.trim();
  const groqKey = process.env.GROQ_API_KEY?.trim();
  const openaiKey = process.env.OPENAI_API_KEY?.trim();

  const { chunks, retrievalMethod } = await retrieveTopChunks(question, geminiKey, 6);
  const systemPrompt = buildSystemPrompt(chunks);

  const uniqueCitations = [];
  const seenLabels = new Set();
  for (const c of chunks) {
    if (c.citation && !seenLabels.has(c.citation.label)) {
      seenLabels.add(c.citation.label);
      uniqueCitations.push(c.citation);
    }
  }

  if (geminiKey) {
    try {
      const llm = await callGeminiChat({ systemPrompt, history, question, apiKey: geminiKey });
      return {
        answer: llm.answer,
        mode: 'rag-llm',
        retrievalMethod,
        provider: llm.provider,
        citations: uniqueCitations.slice(0, 2),
      };
    } catch {
      // Fall through to secondary provider or grounded extractive RAG
    }
  }

  if (groqKey) {
    try {
      const llm = await callOpenAiCompatibleChat({
        url: 'https://api.groq.com/openai/v1/chat/completions',
        model: GROQ_CHAT_MODEL,
        providerName: 'Groq Llama 3.3',
        systemPrompt,
        history,
        question,
        apiKey: groqKey,
      });
      return {
        answer: llm.answer,
        mode: 'rag-llm',
        retrievalMethod,
        provider: llm.provider,
        citations: uniqueCitations.slice(0, 2),
      };
    } catch {
      // Fall through cleanly
    }
  }

  if (openaiKey) {
    try {
      const llm = await callOpenAiCompatibleChat({
        url: 'https://api.openai.com/v1/chat/completions',
        model: OPENAI_CHAT_MODEL,
        providerName: 'OpenAI GPT-4o mini',
        systemPrompt,
        history,
        question,
        apiKey: openaiKey,
      });
      return {
        answer: llm.answer,
        mode: 'rag-llm',
        retrievalMethod,
        provider: llm.provider,
        citations: uniqueCitations.slice(0, 2),
      };
    } catch {
      // Fall through cleanly
    }
  }

  // Grounded extractive RAG fallback when no LLM API key is configured on the server
  const lead = chunks[0];
  return {
    answer: lead
      ? `${lead.text.slice(0, 360)}${lead.text.length > 360 ? '...' : ''}`
      : `${personalInfo.name} is a ${personalInfo.role} specializing in Full-Stack development, RAG, and Multi-Agent AI workflows.`,
    mode: 'rag-extractive',
    retrievalMethod,
    provider: 'RAG Index (Set GEMINI_API_KEY or GROQ_API_KEY for full LLM chat)',
    citations: uniqueCitations.slice(0, 2),
  };
}
