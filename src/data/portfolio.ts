/**
 * SINGLE SOURCE OF TRUTH FOR ALL PORTFOLIO CONTENT
 * ------------------------------------------------
 * Replace image paths inside /public/images/ when your assets are ready.
 * Fill in your GitHub, LinkedIn, and Resume PDF links below.
 * No dates, numbers, or links are invented here.
 */

export interface ProjectItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  tagline: string;
  color: string;
  image: string;
  hasImage?: boolean;
  mobileImage?: string;
  imageAlt: string;
  status: string;
  stack: string[];
  highlights: string[];
  whatItIs: string[];
  howIBuiltIt: string[];
  /** Single tall full-page screenshot sliced into 3 side-by-side panels (top / middle / bottom) */
  fullPageImage?: string;
  gallery?: string[];
  galleryCaption?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface StackCategory {
  title: string;
  accent: string;
  items: {
    name: string;
    short: string;
  }[];
}

export interface ExperienceItem {
  company: string;
  label: string;
  role?: string;
  period?: string;
  description: string;
  highlights: string[];
  tags: string[];
  beforeImage?: string;
  afterImage?: string;
}

export const PORTFOLIO = {
  name: "BHAVITH",
  displayName: "Bhavith",
  pageTitle: "Bhavith, a history in commits",
  pageDescription:
    "A developer portfolio for Bhavith told as a git history: portrait hero, stacking project cards, stack, sideways client timeline and a merge-to-hire contact section.",
  roleLines: ["Full-stack developer", "with a front-end heart"],
  location: "Thane, India",
  timezone: "Asia/Kolkata",
  email: "bhavithshetty2203@gmail.com",
  links: {
    github: "https://github.com/Bhavithshetty22",
    linkedin: "https://www.linkedin.com/in/bhaviths22",
    resume: "/resume.pdf",
  },
  portrait: {
    /** Place your black-and-white or color portrait at public/images/portrait.jpeg and set exists: true */
    src: "/images/portrait.jpeg",
    exists: true,
    alt: "Portrait of Bhavith",
    placeholderLabel: "portrait.jpeg",
  },
  nav: [
    { href: "/about", label: "About" },
    { href: "/work", label: "Work" },
    { href: "/skills", label: "Skills" },
    { href: "/experience", label: "Experience" },
    { href: "/#contact", label: "Contact" },
  ],
  commits: {
    hero: "git init bhavith",
    about: "commit: add README, who I am",
    work: "feat: ship four projects",
    skills: "chore: install dependencies",
    exp: "log: real client work",
    contact: "merge: bhavith into your team",
  },
  about: {
    marquee: "CREATIVE ENGINEERING  CREATIVE ENGINEERING  CREATIVE ENGINEERING",
    bio: "Hi, I'm Bhavith, a frontend developer passionate about building creative, responsive, and user-focused web experiences. I turn ideas into intuitive digital solutions with a focus on clean design, performance, and functionality.",
    cta: "let's build something impactful.",
  },
  projects: [
    {
      id: "vishield",
      number: "01",
      category: "Cybersecurity & AI Major Project",
      title: "ViShield",
      description:
        "AI-powered real-time voice phishing detection combining Whisper transcription, rule-based heuristics, and TF-IDF + Logistic Regression through weighted risk fusion.",
      tagline: "Real-Time Voice Phishing Detection",
      color: "#173a38",
      image: "/images/vishield.jpg",
      imageAlt: "ViShield project screenshot",
      status: "July 2026 – Present",
      stack: [
        "Python",
        "FastAPI",
        "OpenAI Whisper",
        "Scikit-learn",
        "Streamlit",
        "SQLite",
        "Docker",
        "AWS",
      ],
      highlights: [
        "Accepts WAV, MP3, and M4A audio uploads, manual transcripts, and consent-based browser recording across Hindi, English, and Hinglish.",
        "Hybrid weighted-fusion engine combines rule-based phishing pattern checks with a TF-IDF + Logistic Regression classifier.",
        "Classifies conversations into Safe, Suspicious, and High Risk with explainable risk indicators, flagged transcript excerpts, and recommended actions.",
        "Privacy-conscious processing redacts sensitive details and minimizes retention of raw audio and transcripts.",
      ],
      whatItIs: [
        "ViShield is an AI-powered cybersecurity solution built to detect voice phishing (vishing) attacks by analyzing voice conversations and surfacing suspicious communication patterns.",
        "Users can upload audio recordings (WAV, MP3, M4A), enter transcripts manually, or use consent-based browser recording. Designed for Hindi, English, and Hinglish calls, it outputs Safe, Suspicious, or High Risk verdicts alongside explainable indicators, flagged excerpts, and recommended next actions.",
        "Privacy is treated as a first-class constraint: sensitive information is redacted during processing, with safeguards preventing unnecessary storage of raw audio and transcripts.",
      ],
      howIBuiltIt: [
        "The implemented backend runs on Python and FastAPI, using OpenAI Whisper for speech-to-text transcription. A rule-based phishing detection engine runs alongside a Scikit-learn TF-IDF and Logistic Regression classifier, combined via weighted fusion into a three-tier risk score.",
        "Results and detection history are persisted in SQLite and surfaced through a Streamlit analysis dashboard. A dedicated React / React Native application interface is planned as the next integration phase.",
        "Deployment and infrastructure tooling spans Docker, AWS EC2, Amazon ECR, Terraform, GitHub Actions, and CloudWatch for reproducible builds, CI/CD, and monitoring.",
      ],
      galleryCaption: "Screenshots coming soon — add images to public/projects/images/.",
    },
    {
      id: "fitsense",
      number: "02",
      category: "Full-Stack AI Mobile App",
      title: "FitSense",
      description:
        "Hybrid multimodal AI outfit recommendation system combining CLIP visual embeddings, Gemini intent understanding, and Supabase pgvector similarity search.",
      tagline: "Hybrid Multimodal Outfit Recommender",
      color: "#47302a",
      image: "/projects/images/Fitsense.jpg",
      hasImage: true,
      mobileImage: "/projects/mobile/fitsense.png",
      imageAlt: "FitSense project screenshot",
      status: "Sep 2025 – Apr 2026",
      stack: [
        "Expo / React Native",
        "Express",
        "FastAPI",
        "CLIP ViT-B/32",
        "Gemini",
        "Supabase pgvector",
        "Cloudinary",
      ],
      highlights: [
        "Hybrid multimodal pipeline pairing CLIP ViT-B/32 embeddings with Gemini attribute extraction and query expansion.",
        "Express API gateway auto-starts and proxies requests to the FastAPI model server while serving wardrobe items from Supabase.",
        "Supabase Postgres + pgvector with HNSW indexes powers fast cosine similarity search across wardrobe_items and outfit_vectors.",
        "Heuristic re-ranker assembles coherent outfits across top, bottom, shoes, outerwear, and accessory buckets with fallback paths.",
      ],
      whatItIs: [
        "FitSense is a hybrid multimodal AI outfit recommendation app built as a full-stack system combining visual embeddings, LLM-based intent understanding, and vector similarity search.",
        "Users can upload wardrobe items (which go through detection, segmentation, embedding, and attribute extraction) and request outfit recommendations using a text prompt, an optional reference image, or both.",
        "Instead of relying on a single classifier, the system fuses semantic intent from Gemini with visual similarity from CLIP so prompt-only and image-only queries both remain reliable.",
      ],
      howIBuiltIt: [
        "The frontend is built with Expo / React Native and talks to an Express API gateway (Node.js) that auto-starts the FastAPI Python model server, proxies AI endpoints like /api/profile/upload-wardrobe and /api/recommend-outfit, and reads stored wardrobe items from Supabase.",
        "Inside the Python backend, CLIP ViT-B/32 (laion2b_s34b_b79k) encodes clothing images and prompts into visual, text, and combined embeddings, while Gemini expands user intent into structured attributes (color, fit, material, occasion). Media assets are hosted on Cloudinary.",
        "Vectors are stored in Supabase Postgres with pgvector and HNSW indexes across wardrobe_items and outfit_vectors for fast nearest-neighbor cosine search. When image attribute extraction is weak, the pipeline falls back to nearest-vector-neighbor inference before a heuristic re-ranker enforces category bucket compatibility to assemble the final outfit.",
      ],
      fullPageImage: "/projects/long/fitsense.png",
      galleryCaption: "The full page, from header to footer.",
    },
    {
      id: "askora",
      number: "03",
      category: "AI Interview SaaS Platform",
      title: "Askora",
      description:
        "AI-powered, community-driven interview preparation platform with an interactive LLM voice interviewer, custom mock interviews, and personalized progress analytics.",
      tagline: "AI-Powered Interview Prep Platform",
      color: "#241936",
      image: "/projects/images/askora.png",
      hasImage: true,
      mobileImage: "/projects/mobile/askora.png",
      imageAlt: "Askora project screenshot",
      status: "Jun 2025 – Aug 2025",
      stack: [
        "React.js",
        "Next.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Firebase Auth",
        "LLM APIs",
        "Web Speech API",
      ],
      highlights: [
        "AI voice interviewer using LLMs, Speech-to-Text (STT), and Text-to-Speech (TTS) for interactive mock interviews.",
        "Custom interview creation, session management, and interview history with personalized dashboards.",
        "Profile analytics featuring visual progress indicators and activity heatmaps to track preparation consistency.",
        "Community-driven workflows backed by Firebase Authentication and a scalable MERN/Next.js architecture.",
      ],
      whatItIs: [
        "ASKORA is an AI-powered, community-driven interview preparation platform designed to help students and job seekers practice and sharpen their interview skills through interactive mock interviews.",
        "Users can explore and create custom interviews, organize interview sessions, review interview history, and monitor their preparation through personalized dashboards featuring visual progress indicators and activity heatmaps.",
        "At its core is an AI voice interviewer that turns static question banks into realistic conversational practice using Speech-to-Text and Text-to-Speech.",
      ],
      howIBuiltIt: [
        "The application is architected with React.js, Next.js, Node.js, Express.js, and MongoDB, using Firebase Authentication to manage secure user accounts and session state across interview workflows.",
        "Voice-based interaction combines the Web Speech API, Speech-to-Text (STT), and Text-to-Speech (TTS) with LLM APIs to generate relevant, adaptive interview questions and run interactive voice sessions.",
        "The frontend pairs a sleek purple-and-black SaaS interface with personalized learning analytics, giving users clear visibility into completed sessions, history, and consistency over time.",
      ],
      fullPageImage: "/projects/long/askora1.png",
      galleryCaption: "The full page, from header to footer.",
    },
    {
      id: "vstudy",
      number: "04",
      category: "Full-Stack Productivity Platform",
      title: "VStudy",
      description:
        "Full-stack study productivity and analytics web application combining organized workflows, REST API integration, PostgreSQL storage, and activity tracking.",
      tagline: "Full-Stack Productivity & Analytics",
      color: "#3c3d32",
      image: "/projects/images/e9792f11-4dbd-410c-b48d-d3a9480a5523.jpg",
      hasImage: true,
      mobileImage: "/projects/mobile/vstudy.png",
      imageAlt: "VStudy project screenshot",
      status: "Full-Stack Web App",
      stack: [
        "Full-Stack Web",
        "REST APIs",
        "PostgreSQL",
        "Database Design",
        "Analytics",
      ],
      highlights: [
        "Organized digital study and productivity workflows with structured user interactions.",
        "Backend REST API development and integration paired with relational PostgreSQL database management.",
        "Activity tracking and data-driven analytics views for monitoring study progress.",
        "Interactive, user-focused frontend built for clear daily navigation and usability.",
      ],
      whatItIs: [
        "VStudy is a full-stack web application designed to improve the digital study and productivity experience through organized workflows and data-driven insights.",
        "It brings together structured study management, activity tracking, and analytics so users can stay consistent and review their progress inside one focused interface.",
      ],
      howIBuiltIt: [
        "The application connects an interactive frontend to backend REST APIs backed by PostgreSQL, handling relational database design, data integrity, and structured user interactions end to end.",
        "Core focus areas span full-stack integration, productivity workflow logic, and translating raw activity logs into clean analytics views.",
      ],
      fullPageImage: "/projects/long/vstudy1.png",
      galleryCaption: "The full page, from header to footer.",
    },
  ] as ProjectItem[],
  stack: [
    {
      title: "Frontend",
      accent: "#ffd84d",
      items: [
        { name: "JavaScript", short: "JS" },
        { name: "React", short: "Re" },
        { name: "React Native", short: "RN" },
        { name: "Next.js", short: "Nx" },
        { name: "Tailwind CSS", short: "Tw" },
        { name: "GSAP", short: "Gs" },
        { name: "Framer Motion", short: "FM" },
      ],
    },
    {
      title: "Backend",
      accent: "#7fd66b",
      items: [
        { name: "Node.js", short: "No" },
        { name: "Express", short: "Ex" },
        { name: "FastAPI", short: "FA" },
        { name: "Firebase", short: "Fb" },
      ],
    },
    {
      title: "Database",
      accent: "#6cc8ff",
      items: [
        { name: "MongoDB", short: "Mg" },
        { name: "MySQL", short: "My" },
        { name: "PostgreSQL", short: "Pg" },
        { name: "Prisma", short: "Pr" },
      ],
    },
    {
      title: "Tools",
      accent: "#ff8a5c",
      items: [
        { name: "Git", short: "Gt" },
        { name: "Docker", short: "Dk" },
        { name: "AWS", short: "AW" },
      ],
    },
  ] as StackCategory[],
  experience: [
    {
      company: "SocialLords",
      label: "Internship",
      role: "Full Stack Development Intern",
      period: "May 2026 – July 2026",
      description:
        "Built scalable CMS-driven features, reusable ACF backend modules, and redesigned travel platform booking interfaces.",
      highlights: [
        "Built scalable full-stack features using PHP, JavaScript, MySQL, and WordPress for multiple client websites.",
        "Architected reusable backend modules with Advanced Custom Fields (ACF) and custom post types, reducing manual content management.",
        "Improved UI/UX for large travel platforms by redesigning booking interfaces with responsive, performance-focused frontend components.",
        "Collaborated in Agile workflows using Git/GitHub across staging deployments, bug fixes, and production releases.",
      ],
      tags: ["PHP", "JavaScript", "MySQL", "WordPress", "ACF", "Git/GitHub"],
      beforeImage: "/images/sociallords-before.jpg",
      afterImage: "/images/sociallords-after.jpg",
    },
  ] as ExperienceItem[],
  contact: {
    heading: "Merge me into your team.",
    subtitle: "Open to software development internships and roles.",
  },
};
