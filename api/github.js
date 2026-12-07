const GITHUB_USERNAME = 'iamgauravmisra';
const CACHE_TTL_MS = 10 * 60 * 1000;

let cachedPayload = null;
let cachedAt = 0;

const FALLBACK_REPOS = [
  {
    name: 'Multi-Agents',
    description: 'Stateful multi-agent orchestration pipeline using LangGraph, Python, FastAPI & local Ollama LLMs.',
    language: 'Python',
    url: 'https://github.com/iamgauravmisra/Multi-Agents',
    stars: 0,
    updatedAt: null,
  },
  {
    name: 'PDF-RAG-Assistant-',
    description: 'RAG Q&A assistant parsing PDFs with LangChain, ChromaDB vector retrieval & Streamlit.',
    language: 'Python',
    url: 'https://github.com/iamgauravmisra/PDF-RAG-Assistant-',
    stars: 0,
    updatedAt: null,
  },
  {
    name: 'Chess-MinorProject',
    description: 'Real-time two-player online chess platform using React, Node.js, Socket.IO & Chess.js.',
    language: 'JavaScript',
    url: 'https://github.com/iamgauravmisra/Chess-MinorProject',
    stars: 0,
    updatedAt: null,
  },
  {
    name: 'Heart_Disease_Predictor',
    description: 'Clinical risk prediction web app using Scikit-Learn Logistic Regression, Pandas & Streamlit.',
    language: 'Python',
    url: 'https://github.com/iamgauravmisra/Heart_Disease_Predictor',
    stars: 0,
    updatedAt: null,
  },
];

/**
 * Vercel Serverless Function entrypoint for `/api/github`.
 * Returns cached public GitHub profile & recent repositories with safe static fallback.
 */
export default async function handler(req, res) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 's-maxage=600, stale-while-revalidate=1200');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed.' });
  }

  const now = Date.now();
  if (cachedPayload && now - cachedAt < CACHE_TTL_MS) {
    return res.status(200).json(cachedPayload);
  }

  try {
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'gaurav-portfolio-app',
    };

    const [profileRes, reposRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USERNAME}`, { headers }),
      fetch(
        `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6&type=owner`,
        { headers }
      ),
    ]);

    if (!profileRes.ok || !reposRes.ok) {
      throw new Error(`GitHub API responded ${profileRes.status}/${reposRes.status}`);
    }

    const profile = await profileRes.json();
    const reposRaw = await reposRes.json();

    const repos = Array.isArray(reposRaw)
      ? reposRaw
          .filter((r) => !r.fork)
          .slice(0, 4)
          .map((r) => ({
            name: r.name,
            description: r.description || 'Repository on GitHub',
            language: r.language || 'Code',
            url: r.html_url,
            stars: r.stargazers_count || 0,
            updatedAt: r.pushed_at || r.updated_at,
          }))
      : FALLBACK_REPOS;

    cachedPayload = {
      source: 'live',
      username: GITHUB_USERNAME,
      profileUrl: profile.html_url || `https://github.com/${GITHUB_USERNAME}`,
      publicRepos: typeof profile.public_repos === 'number' ? profile.public_repos : repos.length,
      followers: typeof profile.followers === 'number' ? profile.followers : 0,
      repos: repos.length > 0 ? repos : FALLBACK_REPOS,
    };
    cachedAt = now;

    return res.status(200).json(cachedPayload);
  } catch {
    const fallback = {
      source: 'fallback',
      username: GITHUB_USERNAME,
      profileUrl: `https://github.com/${GITHUB_USERNAME}`,
      publicRepos: FALLBACK_REPOS.length,
      followers: null,
      repos: FALLBACK_REPOS,
    };
    return res.status(200).json(fallback);
  }
}
