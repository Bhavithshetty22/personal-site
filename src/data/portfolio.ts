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
  color: string;
  image: string;
  hasImage?: boolean;
  mobileImage?: string;
  imageAlt: string;
  status: string;
  stack: string[];
  highlights: string[];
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
    { href: "#about", label: "About" },
    { href: "#work", label: "Work" },
    { href: "#skills", label: "Skills" },
    { href: "#exp", label: "Experience" },
    { href: "#contact", label: "Contact" },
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
      category: "Final-Year Major Project",
      title: "ViShield",
      description:
        "AI-powered voice phishing detection combining audio spoof detection, speech transcription, and risk analysis. AASIST model achieved 0.48% EER on ASVspoof 2019 LA.",
      color: "#173a38",
      image: "/images/vishield.jpg",
      imageAlt: "ViShield project screenshot",
      status: "July 2026 – Present",
      stack: ["Python", "FastAPI", "PyTorch", "Whisper", "AASIST", "SQLite"],
      highlights: [
        "Developing an AI voice phishing detection system combining spoof detection, speech transcription, and risk analysis (Team of 4).",
        "Trained an AASIST-based audio spoof detection model on 25,380 samples from ASVspoof 2019 Logical Access (LA), achieving 0.48% EER on the dev set.",
        "Integrating the detection pipeline with Whisper and FastAPI to return structured audio analysis results.",
      ],
    },
    {
      id: "fitsense",
      number: "02",
      category: "Mini Project",
      title: "FitSense",
      description:
        "AI outfit recommendation & social fashion platform powered by Computer Vision, FashionCLIP embeddings, and Generative AI on a full-stack MERN architecture.",
      color: "#47302a",
      image: "/projects/images/Fitsense.jpg",
      hasImage: true,
      mobileImage: "/projects/mobile/fitsense.png",
      imageAlt: "FitSense project screenshot",
      status: "Sep 2025 – Apr 2026",
      stack: ["React.js", "Node.js", "MongoDB", "Socket.IO", "FashionCLIP"],
      highlights: [
        "Designed an AI recommendation engine using Computer Vision, FashionCLIP embeddings, and Generative AI for personalized outfit picks.",
        "Built a production-style full-stack app with React.js, Node.js, Express.js, and MongoDB with scalable APIs and database models.",
        "Integrated a social networking module for content sharing, engagement, and AI-assisted fashion discovery.",
      ],
    },
    {
      id: "askora",
      number: "03",
      category: "Mini Project",
      title: "Askora",
      description:
        "Real-time AI interview platform combining Speech-to-Text, Text-to-Speech, and LLM-based question generation for adaptive voice interviews with instant feedback.",
      color: "#233044",
      image: "/projects/images/askora.png",
      hasImage: true,
      mobileImage: "/projects/mobile/askora.png",
      imageAlt: "Askora project screenshot",
      status: "Jun 2025 – Aug 2025",
      stack: ["MERN", "STT / TTS", "LLM", "Firebase Auth"],
      highlights: [
        "Engineered a real-time AI interview system integrating Speech-to-Text (STT), Text-to-Speech (TTS), and LLM-based adaptive questioning.",
        "Built a full-stack MERN application with Firebase Authentication, scalable backend APIs, and personalized progress tracking.",
      ],
    },
    {
      id: "vstudy",
      number: "04",
      category: "Project",
      title: "VStudy",
      description:
        "Add your short description of VStudy in src/data/portfolio.ts.",
      color: "#3c3d32",
      image: "/projects/images/e9792f11-4dbd-410c-b48d-d3a9480a5523.jpg",
      hasImage: true,
      mobileImage: "/projects/mobile/vstudy.png",
      imageAlt: "VStudy project screenshot",
      status: "Case Study",
      stack: ["React", "Tailwind CSS"],
      highlights: [
        "Replace with key feature or technical highlight for VStudy.",
        "Add your role, stack, and live/GitHub links in src/data/portfolio.ts.",
      ],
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
