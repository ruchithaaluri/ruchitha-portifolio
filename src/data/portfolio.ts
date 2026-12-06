export interface StatItem {
  value: string;
  accent?: string;
  label: string;
}

export interface SkillBar {
  label: string;
  percent: number;
}

export interface TechGroup {
  category: string;
  items: string[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  org: string;
  detail?: string;
}

export type ProjectCategory =
  | "All"
  | "Agentic AI"
  | "Developer Tools"
  | "Computer Vision"
  | "AI Systems";

export interface ShowcaseItem {
  number: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  year: string;
  recruiterTagline: string;
  subtitle: string;
  stack: string[];
  metrics: { value: string; label: string }[];
  overview: string;
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  context: string;
}

export interface HackathonEntry {
  year: string;
  name: string;
  outcome: string;
}

export const PROFILE = {
  name: "Ruchitha Aluri",
  monogram: "RA",
  eyebrow: "PORTFOLIO — RUCHITHA ALURI",
  headline: "AI engineer building systems that act.",
  heroSummary:
    "B.Tech AI & ML engineer focused on agentic workflows, local-first diagnostics, and full-stack intelligent software. Based in Guntur, Andhra Pradesh.",
  location: "Guntur, AP, India",
  fullLocation: "Guntur, Andhra Pradesh, India",
  availability: "SWE · AI / GenAI · Full-Stack Intern",
  email: "ruchithaaluri4854@gmail.com",
  targetRoles: [
    "Software Engineering Intern",
    "AI / GenAI Engineer Intern",
    "Full-Stack Developer Intern",
    "Computer Vision & Applied AI Intern",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/ruchithaaluri" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/ruchitha-aluri/" },
    { label: "LeetCode", href: "https://leetcode.com/u/ruchitha_aluri/" },
    { label: "CodeChef", href: "https://www.codechef.com/users/ruchitha_2468" },
    { label: "HackerRank", href: "https://www.hackerrank.com/profile/ruchitha_aluri" },
  ],
};

export const STATS: StatItem[] = [
  { value: "8.63", accent: "/10", label: "B.Tech AI & ML CGPA" },
  { value: "10", accent: "+", label: "MCP agent tools engineered" },
  { value: "185", label: "Automated diagnostic tests" },
  { value: "68.4", accent: "%", label: "FER-2013 CV test accuracy" },
];

export const SKILL_BARS: SkillBar[] = [
  { label: "Agentic AI, LLMs & MCP Workflows", percent: 94 },
  { label: "Python, FastAPI & Backend Systems", percent: 91 },
  { label: "TypeScript, React & Real-Time UIs", percent: 87 },
  { label: "Machine Learning & Computer Vision", percent: 85 },
  { label: "Testing, Docker & Local-First Ops", percent: 82 },
];

export const TECH_STACK: TechGroup[] = [
  { category: "Languages", items: ["Python", "TypeScript", "JavaScript", "SQL"] },
  {
    category: "AI / ML",
    items: ["Scikit-learn", "TensorFlow / Keras", "OpenCV", "YOLO", "OCR", "VLMs", "GenAI", "MCP"],
  },
  {
    category: "Backend",
    items: ["FastAPI", "Express.js", "Django", "REST APIs", "WebSockets", "SSE", "JWT"],
  },
  { category: "Frontend & DB", items: ["React", "HTML / CSS", "MongoDB", "SQLite", "SQLAlchemy"] },
  {
    category: "Tools & Core",
    items: ["Docker", "Git", "pytest", "PySide6", "ONNX Runtime", "DSA", "OOP", "DBMS"],
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    period: "2026",
    role: "Generative AI Virtual Intern",
    org: "SmartBridge — Google Cloud Generative AI Program",
    detail: "2-month program covering LLMs, RAG pipelines, assessments, and applied GenAI work.",
  },
  {
    period: "2024 — 2028",
    role: "B.Tech in Artificial Intelligence & Machine Learning",
    org: "Vignan's Nirula Institute of Science and Technology for Women (JNTUK)",
    detail: "CGPA: 8.63 / 10",
  },
  {
    period: "Certifications",
    role: "Google Cloud & NPTEL Honors",
    org: "Prompt Design in Vertex AI · LLMs · GenAI · Responsible AI · NPTEL Python (Elite + Gold)",
  },
];

export const CATEGORIES: ProjectCategory[] = [
  "All",
  "Agentic AI",
  "Developer Tools",
  "Computer Vision",
  "AI Systems",
];

export const HACKATHONS: HackathonEntry[] = [
  {
    year: "2026",
    name: "Adobe Unlocked Hackathon",
    outcome: "Cleared the technical screening examination and advanced to Round 2.",
  },
  {
    year: "2026",
    name: "Amazon ML Challenge",
    outcome: "Competed as a team participant on applied machine learning modeling (results awaited).",
  },
  {
    year: "2026",
    name: "Amazon Developer Hackathon (Build, Ship, Shape)",
    outcome: "Architected, built, and submitted LifeOS — Agentic Command Center.",
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    number: "01",
    title: "LifeOS — Agentic Command Center",
    category: "Agentic AI",
    year: "2026",
    recruiterTagline: "10 typed MCP tools · ~7s live SSE · TypeScript, React, Express",
    context: "Amazon Developer Hackathon · Build, Ship, Shape",
    subtitle: "Natural-language planning engine that executes multi-step task workflows via MCP.",
    stack: ["TypeScript", "React", "Express.js", "MCP", "Server-Sent Events"],
    metrics: [
      { value: "10", label: "Validated MCP tools" },
      { value: "4 steps", label: "Typical planning loop" },
      { value: "~7 sec", label: "End-to-end execution" },
    ],
    overview:
      "Built an agentic command center that translates natural-language goals into structured execution plans and orchestrates actions across tasks and projects with real-time progress streaming.",
    highlights: [
      "Designed a Model Context Protocol (MCP) tool layer with 10 typed tools and strict input validation for safe, structured feature orchestration.",
      "Streamed live agent step telemetry to the React frontend using Server-Sent Events (SSE), completing typical 4-step planning requests in roughly 7 seconds.",
      "Submitted as an end-to-end entry for the Amazon Developer Hackathon (Build, Ship, Shape).",
    ],
    githubUrl: "https://github.com/ruchithaaluri/lifeos-agentic-command-center",
  },
  {
    number: "02",
    title: "Snapdragon LocalOps AI",
    category: "Developer Tools",
    year: "2026",
    recruiterTagline: "185 automated tests · Offline ONNX CLI · Python, PySide6, SQLite",
    context: "Local-First Diagnostics & Safe Remediation",
    subtitle: "Offline developer diagnostics with ranked root-cause hypotheses and approval-gated fixes.",
    stack: ["Python", "PySide6", "ONNX Runtime", "SQLite", "pytest"],
    metrics: [
      { value: "185", label: "Automated test suite" },
      { value: "100%", label: "Offline deterministic mode" },
      { value: "Human-in-loop", label: "Approval-gated remediation" },
    ],
    overview:
      "Developed a local-first diagnostic suite that ingests application logs and stack traces, extracts grounded evidence, and ranks root-cause hypotheses before executing safe, verified fixes.",
    highlights: [
      "Implemented evidence retrieval and approval-gated remediation through predefined safe actions with before-and-after verification to prevent unsafe automated edits.",
      "Shipped both a PySide6 desktop interface and a headless CLI backed by ONNX Runtime and SQLite, complete with an offline deterministic demo mode.",
      "Backed by 185 documented automated tests covering parsing, ranking, and verification flows.",
    ],
    githubUrl: "https://github.com/ruchithaaluri/snapdragon-localops-ai",
  },
  {
    number: "03",
    title: "Interactive Skill Enhancer",
    category: "Computer Vision",
    year: "2026",
    recruiterTagline: "68.4% FER-2013 accuracy · 7-class MobileNetV2 · FastAPI, React, Docker",
    context: "Full-Stack Assistive AI & 3D Avatar Platform",
    subtitle: "Adaptive learning platform with facial-expression feedback, voice interaction, and caregiver reports.",
    stack: ["Python", "FastAPI", "React", "MongoDB", "TensorFlow/Keras", "OpenCV", "Docker", "Godot"],
    metrics: [
      { value: "68.4%", label: "FER-2013 test accuracy" },
      { value: "7 classes", label: "MobileNetV2 expression model" },
      { value: "Docker", label: "Multi-service Compose stack" },
    ],
    overview:
      "Built an accessible AI learning companion for children and caregivers combining an AI tutor, voice input/read-aloud, sensory-friendly modes, an animated 3D Godot avatar, and computer-vision engagement cues.",
    highlights: [
      "Integrated a 7-class MobileNetV2-based Keras facial-expression classifier (68.4% test accuracy on FER-2013) paired with OpenCV face detection for observational feedback.",
      "Engineered a FastAPI and MongoDB backend tracking learning progress and generating downloadable PDF caregiver reports with ReportLab.",
      "Containerized services with Docker Compose for reproducible local deployment.",
    ],
    githubUrl: "https://github.com/ruchithaaluri/interactive-skill-enhancer",
    liveUrl: "https://interactive-skill-enhancer-xi.vercel.app/",
  },
  {
    number: "04",
    title: "Computer Vision & Multimodal AI Suite",
    category: "Computer Vision",
    year: "2026",
    recruiterTagline: "YOLOv8 · EasyOCR · VQA & Multimodal VLM · Python, Gradio, Streamlit",
    context: "GitHub Featured · Vision, OCR & VLM Agents",
    subtitle: "End-to-end computer vision suite covering YOLOv8 object detection, EasyOCR, VQA, and multimodal vision chat.",
    stack: ["Python", "YOLOv8", "EasyOCR", "OpenCV", "Gradio", "Streamlit", "Vision-Language Models"],
    metrics: [
      { value: "YOLOv8", label: "Object detection & annotation" },
      { value: "EasyOCR", label: "Bounding-box text extraction" },
      { value: "VLM + VQA", label: "Groq & Gemma multimodal agents" },
    ],
    overview:
      "Built a hands-on computer vision and multimodal intelligence suite uniting real-time object detection, OCR text extraction, Visual Question Answering (VQA), and interactive vision-language chat.",
    highlights: [
      "Implemented YOLOv8n object detection (Ultralytics + PIL/Matplotlib) generating bounding-box predictions and annotated output images.",
      "Built an EasyOCR pipeline extracting text regions with bounding-box coordinates and confidence scores for document and scene images.",
      "Shipped both a Streamlit VQA agent (Groq Vision API) and a Gradio multimodal chatbot (OpenRouter Gemma) supporting image-grounded natural-language reasoning.",
    ],
    githubUrl: "https://github.com/ruchithaaluri/Computer_Vision",
  },
  {
    number: "05",
    title: "Voice-Based Concept Understanding Analyzer",
    category: "AI Systems",
    year: "2026",
    recruiterTagline: "Whisper + Sentence-BERT · Librosa fluency scoring · Python, Streamlit",
    context: "GitHub Featured · Speech & Semantic Evaluation AI",
    subtitle: "Evaluates spoken concept mastery and delivery fluency using Whisper, Sentence-BERT, and Librosa.",
    stack: ["Python", "OpenAI Whisper", "Sentence-BERT", "Librosa", "Streamlit", "PDF Reports"],
    metrics: [
      { value: "0–100", label: "Weighted mastery score" },
      { value: "2 modes", label: "Concept & fluency analysis" },
      { value: "Whisper", label: "Speech-to-text + SBERT NLP" },
    ],
    overview:
      "Created an AI evaluation platform that analyzes spoken explanations to measure conceptual clarity, semantic accuracy, reasoning, and speech fluency rather than simple keyword matching.",
    highlights: [
      "Integrated OpenAI Whisper transcription with Sentence-BERT semantic similarity scoring against reference domain concepts.",
      "Extracted acoustic and delivery metrics via Librosa—tracking filler words, pause ratio, words-per-minute, pitch, and energy with waveform visualizations.",
      "Generated structured 0–100 evaluation breakdowns and downloadable PDF reports for learners and interviewers.",
    ],
    githubUrl: "https://github.com/ruchithaaluri/voice-based-concept-understanding-analyzer",
  },
  {
    number: "06",
    title: "Adaptive Interview AI",
    category: "Agentic AI",
    year: "2026",
    recruiterTagline: "Adaptive follow-ups · Mastery analytics · TypeScript, React, Express",
    context: "GitHub Featured · Dynamic Technical Interview Agent",
    subtitle: "Personalized AI technical interview platform that adapts difficulty and follow-ups in real time.",
    stack: ["TypeScript", "React", "Express.js", "Vite", "Tailwind CSS", "Recharts"],
    metrics: [
      { value: "Adaptive", label: "Real-time difficulty scaling" },
      { value: "Memory", label: "Context-aware follow-ups" },
      { value: "Analytics", label: "Topic mastery tracking" },
    ],
    overview:
      "Built an adaptive technical interview agent that plans personalized sessions from candidate profiles, evaluates answers in real time, and generates targeted follow-up questions with performance analytics.",
    highlights: [
      "Implemented stateful interview planning, conversation memory, and automated answer evaluation across multi-topic technical curricula.",
      "Built a React + TypeScript frontend with Recharts mastery visualizations and actionable final interview recommendations.",
      "Connected to an Express.js API managing candidate profiles, interview state, and AI feedback loops.",
    ],
    githubUrl: "https://github.com/ruchithaaluri/Adaptive-interview-ai",
  },
];

export const CONTACT_TOPICS = [
  "SWE Intern",
  "AI / GenAI Intern",
  "Full-Stack Intern",
  "Applied AI / CV Intern",
] as const;