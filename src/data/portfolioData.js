export const personalInfo = {
  name: "Gaurav Mishra",
  shortName: "GM",
  role: "Full Stack Developer & Software Engineer",
  tagline: "Specializing in Full-Stack Web & Mobile development, Python, React, Node.js, RAG, and Multi-Agent AI workflows.",
  location: "Satna, Madhya Pradesh, India",
  hometown: "Karwi, Uttar Pradesh, India",
  phone: "+91 6394482175",
  email: "iamgauravmisra@gmail.com",
  secondaryEmail: "gauravmishrawork@gmail.com",
  portfolioUrl: "https://iamgauravmisra.vercel.app",
  socials: {
    github: "https://github.com/iamgauravmisra",
    linkedin: "https://www.linkedin.com/in/gaurav-mishra-8aa936288",
    twitter: "https://x.com/gaurav_misra_",
    email: "mailto:iamgauravmisra@gmail.com"
  },
  resumeUrl: "/Gaurav%20Mishra%20Resume%20(4).pdf",
  avatarUrl: "/gaurav-profile.jpg",
  avatarFallback: "/gaurav.JPG",
  summary: [
    "Final-year B.Tech Computer Science student (2023–2027) with hands-on internship experience in full-stack web and mobile application development, Retrieval-Augmented Generation (RAG), and multi-agent AI workflows. Skilled in React, Node.js, Python, and SQL, focused on building reliable applications and contributing to real production systems."
  ],
  stats: [
    { label: "B.Tech CSE", value: "2023 — 2027" },
    { label: "DSA Problems Solved", value: "50+ Solved" },
    { label: "Production Role", value: "Software Eng. Intern" },
    { label: "College Hackathon", value: "1st Place Winner" }
  ]
};

export const technicalSkills = {
  languages: [
    { name: "Python", type: "Core & AI" },
    { name: "JavaScript (ES6+)", type: "Core Web" },
    { name: "C++", type: "Algorithms" },
    { name: "Java", type: "OOP & Backend" },
    { name: "SQL", type: "Relational Queries" }
  ],
  webAndMobile: [
    { name: "React", type: "Frontend UI" },
    { name: "React Native", type: "Mobile Apps" },
    { name: "Node.js", type: "Runtime Environment" },
    { name: "Express.js", type: "REST APIs" },
    { name: "FastAPI", type: "Python APIs" },
    { name: "Socket.IO", type: "Real-Time WebSockets" },
    { name: "HTML5", type: "Semantic Markup" },
    { name: "CSS3", type: "Modern Styling" },
    { name: "Tailwind CSS", type: "Utility Styling" },
    { name: "Streamlit", type: "Data Apps" }
  ],
  aiDataAutomation: [
    { name: "LangChain", type: "RAG & LLM Workflows" },
    { name: "LangGraph", type: "Multi-Agent Orchestration" },
    { name: "RAG", type: "Document Grounding" },
    { name: "Ollama", type: "Local LLMs" },
    { name: "Scikit-Learn", type: "Machine Learning" },
    { name: "Pandas", type: "Data Processing" },
    { name: "Selenium", type: "Browser Automation" },
    { name: "OAuth", type: "Authentication" },
    { name: "API Pagination", type: "Backend Scalability" },
    { name: "Application Testing", type: "Functional & E2E" }
  ],
  databasesAndTools: [
    { name: "PostgreSQL", type: "Relational DBMS" },
    { name: "MongoDB", type: "NoSQL Database" },
    { name: "MySQL", type: "Relational DBMS" },
    { name: "ChromaDB", type: "Vector Database" },
    { name: "Git", type: "Version Control" },
    { name: "GitHub", type: "Code Hosting" },
    { name: "Render", type: "Cloud Deployment" }
  ]
};

export const projectsData = [
  {
    id: "multi-agent-research",
    title: "Multi-Agent System",
    subtitle: "Stateful Multi-Agent Orchestration & Privacy-Preserving LLM Workflows",
    stackSummary: "Python, LangGraph, FastAPI",
    category: "AI & Multi-Agent Systems",
    featured: true,
    image: "/multi-agent-research.jpg",
    liveUrl: "https://multi-agents-research.streamlit.app/",
    githubUrl: "https://github.com/iamgauravmisra/Multi-Agents",
    technologies: ["Python", "LangGraph", "FastAPI"],
    highlights: [
      "Architected a stateful multi-agent orchestration pipeline using LangGraph and Python to coordinate specialized LLM agents for automated task routing, analysis, and structured execution.",
      "Integrated local open-weights LLMs via Ollama alongside RESTful FastAPI endpoints and relational database persistence for reliable, privacy-preserving workflow automation."
    ],
    metrics: [
      { label: "Orchestration", value: "Stateful Agents" },
      { label: "Privacy", value: "100% Local LLM" },
      { label: "Backend API", value: "FastAPI + DB" }
    ],
    skillTags: ["Python", "LangGraph", "FastAPI", "Ollama", "RAG", "SQL"],
    architecture: [
      { id: "router", title: "LangGraph Router", role: "State Machine", detail: "Coordinates agent turns, tracks research state, and prevents loop deadlocks across worker nodes." },
      { id: "workers", title: "Search & Reader Agents", role: "Specialized Workers", detail: "Splits discovery, page reading, critique, and synthesis into isolated Python agent steps." },
      { id: "ollama", title: "Ollama Local LLM", role: "Inference Engine", detail: "Runs open-weights language models locally for privacy-preserving execution with zero cloud leakage." },
      { id: "fastapi", title: "FastAPI + Persistence", role: "Backend Layer", detail: "Exposes REST endpoints for orchestration runs and stores task outputs in relational storage." }
    ]
  },
  {
    id: "pdf-rag-assistant",
    title: "PDF RAG Assistant",
    subtitle: "Conversational Q&A Over Multi-Document PDFs with Grounded Citations",
    stackSummary: "Python, LangChain, ChromaDB, Streamlit, LLMs",
    category: "AI & Retrieval Systems",
    featured: true,
    image: "/pdf-rag-assistant.jpg",
    liveUrl: "https://majorproject-rag.vercel.app/",
    githubUrl: "https://github.com/iamgauravmisra/PDF-RAG-Assistant-",
    technologies: ["Python", "LangChain", "ChromaDB", "Streamlit", "LLMs"],
    highlights: [
      "Built a Retrieval-Augmented Generation (RAG) document Q&A assistant that parses PDF files, chunks text, generates vector embeddings, and retrieves contextually grounded answers via ChromaDB.",
      "Developed an interactive Streamlit interface and deployed the application on Streamlit Community Cloud for real-time multi-document querying."
    ],
    metrics: [
      { label: "Retrieval", value: "ChromaDB Vectors" },
      { label: "Grounding", value: "Page Citations" },
      { label: "Input Scope", value: "Multi-Doc PDFs" }
    ],
    skillTags: ["Python", "LangChain", "ChromaDB", "Streamlit", "RAG"],
    architecture: [
      { id: "ingest", title: "PDF Parser & Chunker", role: "Document Pipeline", detail: "Parses multi-page PDF documents and splits content into overlapping semantic chunks with page metadata." },
      { id: "vectors", title: "ChromaDB Vector Store", role: "Semantic Index", detail: "Embeds text chunks and runs top-k vector similarity search for relevant multi-document context." },
      { id: "chain", title: "LangChain Grounding", role: "QA Synthesis", detail: "Prompts the LLM strictly from retrieved PDF segments while preserving source page references." },
      { id: "ui", title: "Streamlit Interface", role: "Interactive App", detail: "Lets users upload multiple PDFs, ask questions, and inspect cited context passages in real time." }
    ]
  },
  {
    id: "chessmaster",
    title: "Real-Time Online Chess Platform",
    subtitle: "Two-Player Live Matches & Move Validation Engine",
    stackSummary: "React, Node.js, Socket.IO, Chess.js",
    category: "Full Stack & WebSockets",
    featured: false,
    image: "/chessmaster.png",
    liveUrl: "https://minorproject-chessmaster.vercel.app/login",
    githubUrl: "https://github.com/iamgauravmisra/Chess-MinorProject",
    technologies: ["React", "Node.js", "Socket.IO", "Chess.js", "Express.js", "Tailwind CSS"],
    highlights: [
      "Built a multiplayer chess web app supporting live two-player matches, server-side move validation, and real-time board updates over WebSockets.",
      "Engineered fully responsive UI layout ensuring smooth, lag-free matches across both desktop and mobile web browsers.",
      "Integrated Chess.js rules engine for turn management, legal move calculations, check/checkmate detection, and board state synchronization."
    ],
    metrics: [
      { label: "Multiplayer", value: "Live WebSockets" },
      { label: "Validation", value: "Server + Chess.js" },
      { label: "Latency", value: "<100ms" }
    ],
    skillTags: ["React", "Node.js", "Socket.IO", "Express.js", "Tailwind CSS", "JavaScript (ES6+)"],
    architecture: [
      { id: "client", title: "React Responsive UI", role: "Game Client", detail: "Renders interactive board state, legal move highlights, and captured piece tracking on desktop & mobile." },
      { id: "ws", title: "Socket.IO Rooms", role: "WebSocket Layer", detail: "Maintains bidirectional match rooms for instant <100ms turn updates between paired opponents." },
      { id: "rules", title: "Chess.js Validator", role: "Server Authority", detail: "Enforces legal moves, turn order, castling/en-passant, and check/checkmate checks server-side." },
      { id: "express", title: "Express + Node API", role: "Session Backend", detail: "Handles player auth, match creation, and persistent room state coordination." }
    ]
  },
  {
    id: "heart-disease-predictor",
    title: "Heart Disease Predictor Web App",
    subtitle: "Supervised Clinical Risk Classification System",
    stackSummary: "Python, Scikit-Learn, Streamlit, Pandas, Joblib",
    category: "Machine Learning & Health",
    featured: false,
    image: "/heart-disease-predictor.png",
    liveUrl: "https://cardiopredicter.streamlit.app/",
    githubUrl: "https://github.com/iamgauravmisra/Heart_Disease_Predictor",
    technologies: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "Joblib", "Machine Learning"],
    highlights: [
      "Trained a classification model on clinical health records to predict heart disease risk and serialized the full preprocessing and inference pipeline with Joblib.",
      "Developed an interactive web interface with Streamlit for quick biometric input parameter testing and instant patient risk scoring.",
      "Hosted the machine learning web application on Streamlit Community Cloud for public access and demonstration."
    ],
    metrics: [
      { label: "Algorithm", value: "Logistic Regression" },
      { label: "Input Features", value: "11 Clinical Signals" },
      { label: "Pipeline", value: "Scaler + Joblib" }
    ],
    skillTags: ["Python", "Scikit-Learn", "Streamlit", "Pandas"],
    architecture: [
      { id: "form", title: "11 Clinical Inputs", role: "Streamlit UI", detail: "Captures Age, Sex, Chest Pain Type, Resting BP, Cholesterol, Fasting BS, ECG, Max HR, Angina, Oldpeak & ST Slope." },
      { id: "encode", title: "Pandas Feature Align", role: "Preprocessing", detail: "One-hot encodes categorical attributes and aligns exact column order from serialized schema (`columns.pkl`)." },
      { id: "scaler", title: "StandardScaler", role: "Normalization", detail: "Transforms clinical measurements using the fitted training scaler (`scaler.pkl`) for consistent inference." },
      { id: "model", title: "Logistic Regression", role: "Joblib Classifier", detail: "Evaluates binary cardiac risk probability cleanly via serialized Scikit-Learn model (`LR_heart.pkl`)." }
    ]
  }
];

export const education = {
  institution: "VITS Satna (RGPV, Bhopal, MP)",
  degree: "B.Tech in Computer Science and Engineering",
  location: "Satna, Madhya Pradesh",
  period: "2023 — 2027",
  coursework: [
    "Data Structures & Algorithms (DSA)",
    "Object-Oriented Programming (OOP)",
    "Database Management Systems (DBMS)",
    "Multi-Agent Systems",
    "Problem Solving"
  ],
  schooling: [
    { school: "Ashok Public School, Karwi, Uttar Pradesh (CBSE)", title: "Class XII (PCM)", status: "Completed" },
    { school: "Ashok Public School, Karwi, Uttar Pradesh (CBSE)", title: "Class X (Matriculation)", status: "Completed" }
  ]
};

export const achievements = [
  {
    title: "Hackathon Winner (1st Place)",
    description: "Won first place in the College Hackathon by developing an IoT-based pothole detection system utilizing ESP32-CAM, MPU-6050 accelerometer, and GPS modules for real-time hazard identification.",
    tag: "Hardware & IoT Innovation",
    highlight: "1st Place Winner"
  },
  {
    title: "50+ DSA Problems Solved",
    description: "Solved 50+ Data Structures and Algorithms problems across LeetCode, GeeksforGeeks, CodeForces, and CodeChef, strengthening core algorithmic efficiency, problem-solving, and clean code principles.",
    tag: "Algorithms & Problem Solving",
    highlight: "50+ Problems"
  }
];

export const professionalExperience = [
  {
    role: "Software Engineering Intern",
    organization: "Dream Filler",
    location: "Satna, Madhya Pradesh",
    period: "April 2026 — Present",
    type: "Internship",
    description: "Developing production full-stack mobile applications, backend REST APIs, automated social media workflows, and quality assurance testing suites for industrial transport and mining operations.",
    contributions: [
      "Built a full-stack mobile application for transport and mining operations, handling backend REST APIs, database queries, and server-side pagination for large record sets.",
      "Integrated OAuth login flows and created an automated workflow to generate and publish Instagram posts.",
      "Worked on updating existing production projects and ran functional and end-to-end tests across multiple applications to catch and fix bugs before release."
    ],
    technologies: ["React Native", "Node.js", "Express.js", "REST APIs", "OAuth", "Social Media Automation", "Application Testing", "SQL", "Git"]
  }
];

export const navigationItems = [
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "About", href: "#about" },
  { name: "Projects", href: "#work" },
  { name: "Contact", href: "#contact" }
];
