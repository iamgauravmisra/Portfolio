export const personalInfo = {
  name: "Gaurav Mishra",
  shortName: "GM",
  role: "Full Stack Developer & Software Engineer",
  tagline: "Specializing in Full-Stack Web & Mobile development, Python, React, Node.js, and GenAI / RAG systems.",
  status: "Available for full-time opportunities",
  location: "Satna, Madhya Pradesh, India",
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
  resumeUrl: "/GauravMishraResume.pdf",
  avatarUrl: "/gaurav-profile.jpg",
  avatarFallback: "/gaurav.JPG",
  summary: [
    "B.Tech CSE student (2023–2027) with internship experience in full-stack web and mobile development. Skilled in React, React Native, Node.js, Python, and SQL, with hands-on experience in GenAI, RAG pipelines, FAISS vector search, WebSockets, and automated testing."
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
    { name: "Socket.IO", type: "Real-Time WebSockets" },
    { name: "Tailwind CSS", type: "Utility Styling" },
    // { name: "HTML5 / CSS3", type: "Semantic Design" },
    { name: "Streamlit", type: "Data Apps" }
  ],
  aiDataAutomation: [
    { name: "LangChain", type: "RAG & LLM Workflows" },
    { name: "FAISS", type: "Vector Indexing" },
    { name: "RAG Architecture", type: "Document Grounding" },
    { name: "Scikit-Learn", type: "Machine Learning" },
    { name: "Pandas", type: "Data Processing" },
    // { name: "Selenium", type: "Browser Automation" },
    { name: "OAuth 2.0", type: "Authentication" },
    // { name: "Application Testing", type: "Functional & E2E" }
  ],
  databasesAndTools: [
    { name: "PostgreSQL", type: "Relational DBMS" },
    { name: "MongoDB", type: "NoSQL Database" },
    { name: "MySQL", type: "Relational DBMS" },
    { name: "Git & GitHub", type: "Version Control" },
    { name: "Render", type: "Cloud Deployment" },
    { name: "Vercel", type: "Web Hosting" },
    { name: "Postman", type: "API Testing" }
  ]
};

export const projectsData = [
  {
    id: "multi-agent-research",
    title: "ResearchMind — Multi-Agent AI Research System",
    subtitle: "Automated 4-Agent Pipeline for Search, Scraping, Writing & Critique",
    stackSummary: "Python, LangChain, Gemini 2.5 Flash, Tavily, Streamlit",
    category: "AI & Multi-Agent Systems",
    featured: true,
    image: "/multi-agent-research.jpg",
    liveUrl: "https://multi-agents-research.streamlit.app/",
    githubUrl: "https://github.com/iamgauravmisra/Multi-Agents",
    technologies: ["Python", "LangChain", "Gemini 2.5 Flash", "Tavily", "BeautifulSoup", "Streamlit"],
    highlights: [
      "Built an automated 4-agent AI research pipeline (Search, Reader/Scraper, Writer, and Critic) orchestrated with LangChain and Google Gemini 2.5 Flash.",
      "Implemented custom LangChain tools powered by Tavily web search and BeautifulSoup HTML extraction to gather, clean, and synthesize live web content.",
      "Designed structured report generation with source citations and an automated Critic chain review, deployed live on Streamlit Community Cloud."
    ],
    metrics: [
      { label: "Architecture", value: "4-Agent Pipeline" },
      { label: "LLM Engine", value: "Gemini 2.5 Flash" },
      { label: "Live Search", value: "Tavily + BS4" }
    ]
  },
  {
    id: "pdf-rag-assistant",
    title: "PDF RAG Assistant",
    subtitle: "Conversational Q&A Over Documents with Grounded Citations",
    stackSummary: "Python, LangChain, FAISS, Streamlit, PyPDF",
    category: "AI & Retrieval Systems",
    featured: true,
    image: "/pdf-rag-assistant.jpg",
    liveUrl: "https://pdf-rag-assistant-vits.streamlit.app/",
    githubUrl: "https://github.com/iamgauravmisra/PDF-RAG-Assistant-",
    technologies: ["Python", "LangChain", "FAISS", "Streamlit", "PyPDF", "Vector Embeddings"],
    highlights: [
      "Built a Retrieval-Augmented Generation (RAG) web application enabling conversational Q&A over uploaded PDF documents with source-grounded citations.",
      "Engineered an automated document ingestion pipeline using PyPDF and recursive text chunking, storing vector embeddings in a FAISS index for low-latency semantic search.",
      "Deployed a responsive live web application on Streamlit Community Cloud with real-time query responses and page-level reference verification."
    ],
    metrics: [
      { label: "Search Index", value: "FAISS Vectors" },
      { label: "Grounding", value: "Source Citations" },
      { label: "Deployment", value: "Streamlit Cloud" }
    ]
  },
  {
    id: "chessmaster",
    title: "Real-Time Online Chess Platform",
    subtitle: "Two-Player Live Matches & Move Validation Engine",
    stackSummary: "React, Node.js, Socket.IO, Chess.js",
    category: "Full Stack & WebSockets",
    featured: false,
    image: "https://images.unsplash.com/photo-1586165368502-1bad197a6461?w=1200&h=800&fit=crop&q=80",
    liveUrl: "https://minorproject-chessmaster.vercel.app/login",
    githubUrl: "https://github.com/iamgauravmisra/Chess-MinorProject",
    technologies: ["React", "Node.js", "Socket.IO", "Chess.js", "Express.js", "Tailwind CSS"],
    highlights: [
      "Built a multiplayer chess web app supporting live two-player matches, server-side move validation, and real-time board updates over WebSockets.",
      "Engineered fully responsive UI layout ensuring smooth, lag-free matches across both desktop and mobile web browsers.",
      "Integrated Chess.js rules engine for turn management, legal move calculations, check/checkmate detection, and board state synchronization."
    ],
    metrics: [
      { label: "Sync Engine", value: "Socket.IO" },
      { label: "Move Logic", value: "Chess.js Engine" },
      { label: "Latency", value: "<100ms" }
    ]
  },
  {
    id: "heart-disease-predictor",
    title: "Heart Disease Predictor Web App",
    subtitle: "Supervised Clinical Risk Classification System",
    stackSummary: "Python, Scikit-Learn, Streamlit, Pandas, Joblib",
    category: "Machine Learning & Health",
    featured: false,
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1200&h=800&fit=crop&q=80",
    liveUrl: "https://cardiopredicter.streamlit.app/",
    githubUrl: "https://github.com/iamgauravmisra/Heart_Disease_Predictor",
    technologies: ["Python", "Scikit-Learn", "Streamlit", "Pandas", "Joblib", "Machine Learning"],
    highlights: [
      "Trained a classification model on clinical health records to predict heart disease risk and serialized the full preprocessing and inference pipeline with Joblib.",
      "Developed an interactive web interface with Streamlit for quick biometric input parameter testing and instant patient risk scoring.",
      "Hosted the machine learning web application on Streamlit Community Cloud for public access and demonstration."
    ],
    metrics: [
      { label: "ML Model", value: "Scikit-Learn" },
      { label: "Serialization", value: "Joblib Pipeline" },
      { label: "Hosting", value: "Streamlit Cloud" }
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
    "Operating Systems & Computer Networks",
    "Problem Solving & Application Testing"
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
  { name: "Work", href: "#work" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" }
];
