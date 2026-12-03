export interface HighlightCard {
  title: string;
  description: string;
  icon: 'brain' | 'code' | 'layers' | 'zap';
}

export interface SkillCategory {
  title: string;
  icon: 'code' | 'boxes' | 'cpu' | 'wrench' | 'database' | 'cloud';
  accent: 'brand' | 'accent';
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location: string;
  bullets: string[];
}

export interface ProjectItem {
  monogram: string;
  title: string;
  period: string;
  description: string;
  features: string[];
  technologies: { label: string; tone: 'brand' | 'accent' | 'slate' }[];
  githubUrl?: string;
}

export interface EducationItem {
  level: string;
  institution: string;
  period: string;
  location: string;
  score: string;
  emoji: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  completed: string;
  tone: 'brand' | 'accent';
}

export interface AchievementItem {
  title: string;
  organization: string;
  description: string;
  date: string;
  tone: 'amber' | 'brand' | 'accent';
  icon: 'trophy' | 'medal' | 'dumbbell';
}

export const profile = {
  initials: 'AK',
  avatarUrl: '/profile.jpg',
  firstName: 'Abhishek',
  lastName: 'Kumar',
  fullName: 'Abhishek Kumar',
  role: 'Artificial Intelligence Engineer',
  badgeRole: 'AI Engineer',
  status: 'AVAILABLE FOR OPPORTUNITIES',
  locationShort: 'Noida, Uttar Pradesh, India',
  locationFull: 'Noida, Uttar Pradesh, India',
  email: 'abhishekkumarcse2001@gmail.com',
  phone: '+91 90120 38177',
  linkedinHandle: 'abhishek-k-0b4267274',
  linkedinUrl: 'https://www.linkedin.com/in/abhishek-k-0b4267274',
  githubHandle: 'abhi200190',
  githubUrl: 'https://github.com/abhi200190',
  resumeUrl: '#contact',
  heroBio:
    'AI Engineer with hands-on experience in building LLM applications, multi-agent AI systems, Retrieval-Augmented Generation (RAG), and conversational AI using Python, LangGraph, LangChain, and Streamlit. Passionate about developing intelligent AI solutions that solve real-world problems.',
};

export const navLinks = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Certifications', href: '#certifications', id: 'certifications' },
  { label: 'Achievements', href: '#achievements', id: 'achievements' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const aboutHighlights: HighlightCard[] = [
  {
    title: 'AI / LLM Systems',
    description:
      'Building stateful multi-agent workflows, tool-calling agents, and human-in-the-loop LLM systems.',
    icon: 'brain',
  },
  {
    title: 'Python Engineering',
    description:
      'Writing modular Python pipelines, data preprocessing workflows, and model optimization routines.',
    icon: 'code',
  },
  {
    title: 'End-to-End Delivery',
    description:
      'Shipping full RAG & conversational AI solutions with LangGraph, LangChain, and Streamlit UIs.',
    icon: 'layers',
  },
  {
    title: 'Workflow Automation',
    description:
      'Integrating Groq, OpenAI, and Gemini APIs alongside N8N, MCP, and CI/CD automation.',
    icon: 'zap',
  },
];

export const skillCategories: SkillCategory[] = [
  {
    title: 'Programming Languages',
    icon: 'code',
    accent: 'brand',
    items: ['Python', 'Java', 'SQL'],
  },
  {
    title: 'AI Frameworks',
    icon: 'boxes',
    accent: 'accent',
    items: ['LangChain', 'LangGraph', 'TensorFlow', 'PyTorch'],
  },
  {
    title: 'LLM Technologies',
    icon: 'cpu',
    accent: 'brand',
    items: [
      'RAG',
      'Prompt Engineering',
      'AI Agents',
      'Multi-Agent Systems',
      'LLM Applications',
      'AI Workflow Automation',
    ],
  },
  {
    title: 'Tools',
    icon: 'wrench',
    accent: 'accent',
    items: [
      'Git',
      'GitHub',
      'VS Code',
      'Streamlit',
      'LangSmith',
      'Groq API',
      'N8N',
      'MCP',
      'CI/CD',
    ],
  },
  {
    title: 'Vector Databases',
    icon: 'database',
    accent: 'brand',
    items: ['FAISS', 'ChromaDB'],
  },
  {
    title: 'External APIs',
    icon: 'cloud',
    accent: 'accent',
    items: ['Google Gemini API', 'OpenAI API', 'YouTube Transcript API'],
  },
];

export const experiences: ExperienceItem[] = [
  {
    role: 'Artificial Intelligence Internship',
    company: 'Infosys',
    period: 'Jul 2025 — Jul 2026',
    location: 'Bhubaneswar, India',
    bullets: [
      'Built AI-powered applications using LangGraph and LangChain for autonomous task execution.',
      'Developed LLM-based chatbots integrating memory, tool calling, and human-in-the-loop workflows.',
      'Applied Python-based preprocessing and model optimization techniques to improve AI application performance.',
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    monogram: 'AU',
    title: 'Autonomous Cognitive Engine (ACE) for Deep Research',
    period: 'Jan 2026 — Jul 2026',
    description:
      'Developed a stateful multi-agent AI system for autonomous research and long-horizon task execution with specialized AI agents.',
    features: [
      'Stateful multi-agent architecture for autonomous research',
      'Task planning, agent routing, memory management & quality validation',
      'Specialized agents for research, coding, analysis, and reporting',
      'Interactive Streamlit interface powered by LangGraph & Pydantic',
    ],
    technologies: [
      { label: 'Python', tone: 'brand' },
      { label: 'LangGraph', tone: 'accent' },
      { label: 'LangChain', tone: 'brand' },
      { label: 'Groq LLM', tone: 'slate' },
      { label: 'Streamlit', tone: 'brand' },
      { label: 'LangSmith', tone: 'accent' },
      { label: 'Pydantic', tone: 'slate' },
    ],
  },
  {
    monogram: 'YO',
    title: 'YouTube AI Chatbot',
    period: 'May 2026 — Jun 2026',
    description:
      'Developed an AI-powered chatbot that answers questions from YouTube video content using Retrieval-Augmented Generation (RAG).',
    features: [
      'Automated YouTube video transcript extraction & processing',
      'Semantic embedding generation and indexing in FAISS/ChromaDB',
      'Context-grounded retrieval for accurate video Q&A responses',
      'Multi-provider LLM support (Google, Groq, OpenAI APIs)',
    ],
    technologies: [
      { label: 'Python', tone: 'brand' },
      { label: 'Streamlit', tone: 'slate' },
      { label: 'LangChain', tone: 'brand' },
      { label: 'FAISS/ChromaDB', tone: 'accent' },
      { label: 'Google/Groq/OpenAI API', tone: 'accent' },
      { label: 'YouTube Transcript API', tone: 'slate' },
    ],
  },
  {
    monogram: 'AI',
    title: 'AI Conversational Assistant',
    period: 'Apr 2026 — May 2026',
    description:
      'Built a stateful AI chatbot using LangGraph StateGraph with persistent memory, tool-calling stock market agents, and human-in-the-loop approval.',
    features: [
      'Persistent context-aware memory via LangGraph MemorySaver',
      'Tool-calling agents for stock market data retrieval',
      'Simulated stock trading execution using external APIs',
      'Human-in-the-Loop (HITL) interrupt & resume for sensitive actions',
    ],
    technologies: [
      { label: 'Python', tone: 'brand' },
      { label: 'LangGraph', tone: 'accent' },
      { label: 'LangChain', tone: 'brand' },
      { label: 'Groq API', tone: 'accent' },
      { label: 'Streamlit', tone: 'slate' },
      { label: 'MemorySaver', tone: 'slate' },
    ],
  },
  {
    monogram: 'VO',
    title: 'Voice-Controlled AI Assistant (Jarvis)',
    period: 'Oct 2025 — Nov 2025',
    description:
      'Developed a personal AI assistant named Jarvis capable of interacting with users through voice commands and automated tasks.',
    features: [
      'Voice input recognition and text-to-speech response system',
      'Functional, offline-capable virtual assistant execution',
      'Natural language processing for automated task workflows',
      'Modular integration of Python automation libraries',
    ],
    technologies: [
      { label: 'Python', tone: 'brand' },
      { label: 'NLP', tone: 'accent' },
      { label: 'Voice Input / TTS', tone: 'slate' },
      { label: 'Automation', tone: 'brand' },
    ],
  },
];

export const education: EducationItem[] = [
  {
    level: 'B.Tech in Computer Science Engineering',
    institution: 'Dr. A.P.J. Abdul Kalam Technical University',
    period: 'Aug 2021 — May 2025',
    location: 'Uttar Pradesh, India',
    score: '60%',
    emoji: '🎓',
  },
  {
    level: 'Diploma',
    institution: 'Govt. BET UP',
    period: 'May 2019 — Mar 2021',
    location: 'Uttar Pradesh, India',
    score: '65%',
    emoji: '📘',
  },
];

export const certifications: CertificationItem[] = [
  {
    title: 'Generative AI Essentials With LangChain',
    issuer: 'Infosys',
    completed: 'Completed Jul 2026',
    tone: 'brand',
  },
  {
    title: 'Prompt Engineering',
    issuer: 'Infosys',
    completed: 'Completed Sep 2025',
    tone: 'accent',
  },
  {
    title: 'Fundamentals of AI, ML and Generative AI on AWS',
    issuer: 'Infosys',
    completed: 'Completed Aug 2025',
    tone: 'brand',
  },
  {
    title: 'Full Stack Web Development',
    issuer: 'Brillica Services',
    completed: 'Completed Jul 2022',
    tone: 'accent',
  },
];

export const achievements: AchievementItem[] = [
  {
    title: 'Certificate of Project Execution Excellence',
    organization: 'Infosys Springboard PM Internship (2025–2026)',
    description:
      'Awarded for demonstrating outstanding ownership, technical excellence, and successful project execution.',
    date: 'Jul 2026',
    tone: 'amber',
    icon: 'trophy',
  },
  {
    title: 'State-Level Football Player',
    organization: 'Represented Uttar Pradesh',
    description:
      'Selected to represent the district/team at the state-level football tournament.',
    date: 'May 2015',
    tone: 'accent',
    icon: 'dumbbell',
  },
  {
    title: 'Interests & Personal Pursuits',
    organization: 'Beyond Engineering',
    description:
      'Passionate about Football, Travelling, and Painting — balancing technical problem-solving with creativity and teamwork.',
    date: 'Football · Travelling · Painting',
    tone: 'brand',
    icon: 'medal',
  },
];
