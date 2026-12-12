// ============================================================
// Central portfolio data — synced with latest resume (Jul 2026),
// verified live Vercel/Streamlit apps, GitHub repos, and papers.
// ============================================================

export interface ProjectItem {
  id: string;
  category: "3D Digital Twins" | "AI & Symbolic Apps";
  tag: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  githubUrl: string;
  demoUrl: string;
  embedSupported?: boolean;
}

export interface PaperItem {
  id: string;
  year: string;
  venue: string;
  venueFull: string;
  location: string;
  date: string;
  status: string;
  title: string;
  description: string;
  contributions: string[];
  tags: string[];
  metrics: { label: string; value: string }[];
  authors: string;
  paperUrl: string;
  githubUrl: string | null;
}

export const profile = {
  name: "Tejas Naik J",
  brand: "TEJAS",
  monogram: "TNJ",
  headline: "Software Engineer",
  subHeadline: "AI/ML & Application Development",
  roles: [
    "Software Engineer",
    "AI / ML Researcher",
    "3D & AR Systems Builder",
  ],
  statusBadge: "B.Tech CSE '26 Graduate · PES University, Bengaluru",
  availability: "Open to Software Engineer & AI/ML Roles",
  location: "Bengaluru, India",
  avatar: "/images/tejas.jpg",
  blurb:
    "Computer Science graduate (PES University, July 2026) building reliable RAG pipelines, spatial AR navigation apps, and interactive 3D & Python web systems. Published co-author across attention-based hallucination detection and multilingual hospital wayfinding.",
  email: "tejasnaikj9@gmail.com",
  phone: "+91 9742547647",
  github: "https://github.com/tejasnaikj",
  githubRepos: "https://github.com/tejasnaikj?tab=repositories",
  linkedin: "https://www.linkedin.com/in/tejas-naik-j",
  resumeUrl: "/resume.pdf",
};

export const aboutMe = {
  eyebrow: "01 / About Me",
  heading: "Engineer by craft,",
  headingAccent: "researcher by curiosity.",
  paragraphs: [
    "I'm Tejas Naik J, a 2026 Computer Science & Engineering graduate from PES University, Bengaluru. My work sits at the intersection of applied machine learning, interactive 3D web simulation, and full-stack Python development.",
    "During my ML research internship at the CDSAML Lab under Dr. S. Vanitha, I co-developed CAR-HAL to detect generation-tier hallucinations in RAG pipelines by inspecting internal transformer attention patterns. Alongside published research on AR hospital wayfinding (CareNav, IEEE SmartNets 2026), I've built and deployed live Three.js digital twins, agentic tool-calling workflows, and symbolic Python applications on Vercel.",
  ],
  details: [
    { label: "Location", value: "Bengaluru, India" },
    { label: "Education", value: "B.Tech CSE, PES University (CGPA 7.89)" },
    { label: "Graduated", value: "July 2026" },
    { label: "Research Lab", value: "CDSAML Lab, PES University" },
    { label: "Languages", value: "English, Kannada, Hindi" },
    { label: "Focus", value: "SWE, AI/ML & Interactive 3D" },
  ],
};

export const focusAreas = [
  {
    id: "ai-rag",
    index: "01",
    icon: "brain-circuit",
    title: "AI, RAG & Hallucination Detection",
    description:
      "Designing hybrid FAISS + BM25 retrieval pipelines, transformer attention metrics (CAR-HAL), DeBERTa-v3 calibration ensembles, and native Gemini tool-calling agents.",
    accent: "indigo",
    tags: ["PyTorch", "FAISS", "Mistral-7B", "DeBERTa-v3"],
  },
  {
    id: "ar-spatial",
    index: "02",
    icon: "glasses",
    title: "AR & Spatial Wayfinding",
    description:
      "Shipping accessible indoor AR navigation in Unity 3D, ARCore, and Flutter paired with real-time multilingual speech translation for clinical environments.",
    accent: "cyan",
    tags: ["Unity 3D", "ARCore", "Flutter", "6-DoF Pose"],
  },
  {
    id: "digital-twins",
    index: "03",
    icon: "box",
    title: "Real-Time 3D Digital Twins",
    description:
      "Modeling mechanical assemblies in Blender and rendering interactive physics-driven browser simulations in Three.js, React, and Vite with live telemetry charts.",
    accent: "emerald",
    tags: ["Three.js", "Blender", "Vite", "WebGL"],
  },
  {
    id: "python-web",
    index: "04",
    icon: "server",
    title: "Python & Full-Stack Web Apps",
    description:
      "Building serverless Python APIs, SymPy symbolic computing tools, Tkinter desktop utilities, and modern web interfaces deployed cleanly on Vercel.",
    accent: "amber",
    tags: ["Python", "SymPy", "Vercel", "Streamlit"],
  },
] as const;

export const projects: ProjectItem[] = [
  {
    id: "hal-hack",
    category: "3D Digital Twins",
    tag: "Live on Vercel",
    title: "HAL_HACK — Helicopter Fuel Injection Twin",
    description:
      "Real-time 3D digital twin of the Bendix RSA helicopter fuel injection system modeled in Blender and rendered in Three.js + Vite with studio PBR lighting, throttle & mixture linkage animations, and live fluid telemetry.",
    highlights: [
      "BFS ring-centerline shader keeps fluid pulses perpendicular around every 90° bend",
      "3-mode Metering Telemetry chart (Fuel & Air, Chamber ΔP, Flight Profile)",
      "Interactive Engine ON/OFF, Throttle & Mixture levers from ground idle to cruise",
    ],
    stack: ["Three.js", "Blender", "Vite", "WebGL", "JavaScript"],
    githubUrl: "https://github.com/tejasnaikj/HAL_HACK",
    demoUrl: "https://halhack.vercel.app",
    embedSupported: true,
  },
  {
    id: "disk-brake-twin",
    category: "3D Digital Twins",
    tag: "Live on Vercel",
    title: "DigitalTwinProject — Brake Thermal Twin",
    description:
      "Physics-based automotive digital twin calculating front brake disc temperature dynamics for a Suzuki Ignis under kinetic braking energy, Stefan–Boltzmann radiation, Newton's cooling convection, and dynamic axle weight transfer.",
    highlights: [
      "Real-time disc temperature evolution & brake-fade monitoring",
      "Dynamic front-axle braking weight transfer equations",
      "Built with React, Three.js, GSAP, and thermodynamic modeling",
    ],
    stack: ["React", "Three.js", "GSAP", "Vite"],
    githubUrl: "https://github.com/tejasnaikj/DigitalTwinProject",
    demoUrl: "https://digital-twin-assignment1.vercel.app",
    embedSupported: true,
  },
  {
    id: "scientific-calculator",
    category: "AI & Symbolic Apps",
    tag: "Live on Vercel",
    title: "Scientific & Symbolic Calculator",
    description:
      "Full-stack scientific and calculus calculator powered by a shared Python + SymPy engine — deployed both as a Vercel serverless web app (/api/calculate) and a dark Tkinter desktop GUI.",
    highlights: [
      "Safe AST evaluator supporting DEG/RAD trig, atan2 coordinates & negative cube roots",
      "Symbolic differentiation, indefinite & definite integration via SymPy serverless API",
      "Unified calc_engine.py powering both the web frontend and desktop Tkinter app",
    ],
    stack: ["Python", "SymPy", "Vercel Serverless", "HTML/CSS/JS", "Tkinter"],
    githubUrl: "https://github.com/tejasnaikj/Scientific-Calculator",
    demoUrl: "https://scientific-calculator-pi-azure.vercel.app",
    embedSupported: true,
  },
  {
    id: "skylark",
    category: "AI & Symbolic Apps",
    tag: "Live on Streamlit",
    title: "Skylark Ops Coordinator (AeroOps)",
    description:
      "Conversational drone operations AI agent automating pilot roster management, fleet matching, and mission scheduling using an 11-tool native Gemini 2.5 Flash function-calling schema backed by live Google Sheets.",
    highlights: [
      "11 deterministic Python tools replacing fragile text-JSON parsing",
      "Detects certification gaps, weather-rating mismatches & overlapping mission dates",
      "Supports urgent mission reassignment when pilots or drones go unavailable",
    ],
    stack: ["Python", "Gemini 2.5 Flash", "Streamlit", "Google Sheets API"],
    githubUrl: "https://github.com/tejasnaikj/Skylark_Operations",
    demoUrl: "https://skylarkoperations.streamlit.app/",
    embedSupported: false,
  },
];

export const projectFilters = [
  "All",
  "3D Digital Twins",
  "AI & Symbolic Apps",
] as const;

export const papers: PaperItem[] = [
  {
    id: "carenav-paper",
    year: "2026",
    venue: "IEEE SmartNets 2026",
    venueFull:
      "8th IEEE International Conference on Smart Applications, Communications and Networking",
    location: "Rome, Italy",
    date: "Jul 2026",
    status: "Presented & Published · IEEE Xplore",
    title: "CareNav: A Multimodal Framework for Linguistic and Spatial Healthcare Access",
    description:
      "Hospitals pose simultaneous spatial and language barriers for first-time visitors, elderly patients, and non-local speakers. CareNav unifies real-time two-way English–Kannada speech translation with ARCore 6-DoF indoor navigation and A* accessible routing inside one context-shared mobile workflow.",
    contributions: [
      "Four-layer Flutter + Unity 3D (6000.2.7f2) + ARCore architecture with 6-DoF point-cloud localization.",
      "A* pathfinding honoring corridor width, elevator transitions, and stair-avoidance accessibility rules.",
      "Dual SQLite (AES-256) + Firebase data split keeping interaction transcripts private on-device.",
    ],
    tags: ["ARCore", "Unity 3D", "Flutter", "Speech Translation", "Healthcare"],
    metrics: [
      { label: "Navigation Speedup", value: "54.67% faster (4.37m vs 9.64m)" },
      { label: "Accessibility", value: "30 / 30 trials compliant" },
      { label: "Field Validation", value: "PES Hospital, Bengaluru" },
    ],
    authors:
      "Ashutosh Rajesh, Desai Vaishnavi Reddy, Sirigireddy Amitha Reddy, Tejas Naik J — under Dr. Shylaja S.S.",
    paperUrl: "/papers/CareNav_SmartNets_2026.pdf",
    githubUrl: "https://github.com/tejasnaikj/CareNav",
  },
  {
    id: "car-hal-paper",
    year: "2026",
    venue: "IJCACI 2026",
    venueFull:
      "10th International Joint Conference on Advances in Computational Intelligence (Springer LNCS)",
    location: "Alexandria, Virginia, USA (Hybrid)",
    date: "Jul 2026",
    status: "Accepted & Presented",
    title: "CAR-HAL: Attention-Based Hallucination Detection in RAG",
    description:
      "Surface-overlap and embedding detectors routinely misclassify fluent RAG hallucinations as grounded—a failure mode we formalize as Spurious Faithfulness. CAR-HAL probes transformer causal attention directly via the Context Attention Ratio (CAR), paired with AOCS, ICCS, and DeBERTa-v3 in a calibrated logistic regression ensemble.",
    contributions: [
      "Defined Context Attention Ratio (CAR) & layer drift ΔCAR across all 32 Mistral-7B transformer layers.",
      "Identified Spurious Faithfulness affecting 53–65% of hallucinated samples across RGB, RAGTruth & FaithDial.",
      "Characterized the prompt-topology boundary (r_ctx ≳ 0.4 vs dialogue r_ctx ≲ 0.15) governing attention-based signals.",
    ],
    tags: ["RAG", "Hallucination Detection", "Attention Analysis", "Mistral-7B"],
    metrics: [
      { label: "RGB Accuracy", value: "92.5% (p < 0.05)" },
      { label: "RGB Macro-F1", value: "92.0% (5-fold CV: 99.1%)" },
      { label: "Spurious Faithfulness", value: "53–65% caught" },
    ],
    authors: "Tejas Naik J, Dr. S. Vanitha — CDSAML Lab, PES University",
    paperUrl: "/papers/CAR-HAL_IJCACI_2026.pdf",
    githubUrl: null,
  },
];

export const experience = [
  {
    type: "research",
    icon: "microscope",
    title: "Research Intern — ML & RAG Systems",
    org: "CDSAML Lab, PES University · Bengaluru, India",
    period: "Jan 2026 — Apr 2026",
    subtitle: "Under the guidance of Dr. S. Vanitha",
    bullets: [
      "Co-developed CAR-HAL, an attention-based hallucination detection framework for RAG combining Mistral-7B-Instruct-v0.2 attention weights with CAR, AOCS, and ICCS metrics.",
      "Evaluated across RGB and RAGTruth benchmarks, reaching 92.5% accuracy and surfacing spurious faithfulness in 43.3% of initial benchmark queries (53–65% across expanded settings).",
      "Diagnosed data leakage, GMM calibration instability, and label-taxonomy mismatches to establish a clean, reproducible evaluation pipeline.",
      "Authored the full Springer LNCS LaTeX manuscript, completed camera-ready revisions and reviewer responses, and presented the work virtually at IJCACI 2026.",
    ],
  },
  {
    type: "education",
    icon: "graduation-cap",
    title: "B.Tech in Computer Science and Engineering",
    org: "PES University, Bengaluru",
    period: "2022 — Jul 2026 (Graduated)",
    subtitle: "CGPA: 7.89 / 10 · SRN: PES1UG22CS651",
    bullets: [
      "Graduated in July 2026 with strong foundations in Data Structures & Algorithms, Operating Systems, Computer Networks, DBMS, and OOP.",
      "Co-authored two peer-reviewed international conference papers during final-year research and engineering capstone work.",
    ],
  },
  {
    type: "education",
    icon: "book-open",
    title: "Pre-University (PCMC)",
    org: "Vidya Mandir Independent PU College, Bengaluru",
    period: "2020 — 2022",
    subtitle: "Physics, Chemistry, Mathematics & Computer Science",
    bullets: [],
  },
];

export const certifications = [
  {
    title: "Problem Solving (Intermediate)",
    issuer: "HackerRank",
    category: "Algorithms & Data Structures",
  },
  {
    title: "Python for Data Science",
    issuer: "Certification",
    category: "Data Analysis & Python",
  },
];

export const skillGroups = [
  {
    key: "languages",
    label: "Languages",
    icon: "code-2",
    description: "Systems, ML scripting, queries & interactive UI",
    items: ["Python", "C++", "C", "SQL", "JavaScript"],
  },
  {
    key: "aiml",
    label: "AI / ML & RAG",
    icon: "brain-circuit",
    description: "Retrieval, mechanistic probing & agentic workflows",
    items: [
      "RAG",
      "LLMs",
      "Agentic AI",
      "PyTorch",
      "FAISS",
      "BM25",
      "DeBERTa-v3",
      "Mistral-7B",
    ],
  },
  {
    key: "app-3d",
    label: "App, AR & 3D",
    icon: "glasses",
    description: "Spatial wayfinding & WebGL digital twin engines",
    items: ["Three.js", "Unity", "ARCore", "Flutter", "React", "HTML", "CSS"],
  },
  {
    key: "databases-systems",
    label: "Databases & Systems",
    icon: "database",
    description: "Caching, relational storage & distributed orchestration",
    items: ["MySQL", "Redis", "Docker", "Kubernetes", "SymPy", "Tkinter"],
  },
  {
    key: "tools",
    label: "Tools & Platforms",
    icon: "wrench",
    description: "3D asset authoring, build pipelines & deployment",
    items: ["Git", "Vercel", "Blender", "Vite", "LaTeX", "Streamlit"],
  },
  {
    key: "core",
    label: "Core CS",
    icon: "cpu",
    description: "Engineering fundamentals behind every system",
    items: [
      "Data Structures & Algorithms",
      "Operating Systems",
      "Computer Networks",
      "DBMS",
      "OOP",
    ],
  },
];

export const stats = [
  { icon: "folder-kanban", value: "4", label: "Live Deployed Apps" },
  { icon: "globe", value: "3", label: "Vercel Live Builds" },
  { icon: "file-text", value: "2", label: "Published Papers" },
  { icon: "award", value: "92.5%", label: "CAR-HAL RGB Acc." },
];

export const navLinks = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#research", label: "Research" },
  { href: "#experience", label: "Experience" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];
