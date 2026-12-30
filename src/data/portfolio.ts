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
    github: "",
    linkedin: "",
    resume: "/resume.pdf",
  },
  portrait: {
    /** Place your black-and-white or color portrait at public/images/portrait.jpg and set exists: true */
    src: "/images/portrait.jpg",
    exists: true,
    alt: "Portrait of Bhavith",
    placeholderLabel: "portrait.jpg",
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
    marquee: "BUILD. SHIP. REPEAT. BUILD. SHIP.",
    bio: "I build things that feel as good as they look. React and React Native up front, Node and FastAPI behind, AI where it earns its place. I study Computer Engineering at A. P. Shah, University of Mumbai, class of 2027.",
  },
  projects: [
    {
      id: "credit-guard",
      number: "01",
      category: "Machine learning",
      title: "Credit Guard",
      description:
        "Fraud detection for everyday users. Genetic-algorithm feature selection, F1 about 0.82 in testing.",
      color: "#233044",
      image: "/images/credit-guard.jpg",
      imageAlt: "Credit Guard project screenshot",
      status: "Testing ~0.82 F1",
      stack: ["Machine Learning", "Genetic Algorithm", "Python"],
      highlights: [
        "Focused on fraud detection built for everyday users.",
        "Applied genetic-algorithm feature selection to trim noisy inputs.",
        "Reached about 0.82 F1 score during testing.",
      ],
    },
    {
      id: "vishield",
      number: "02",
      category: "Capstone, in progress",
      title: "ViShield",
      description:
        "Flags suspicious calls in Hindi, English and Hinglish with FastAPI, GPT-4o and Firebase.",
      color: "#173a38",
      image: "/images/vishield.jpg",
      imageAlt: "ViShield project screenshot",
      status: "In Progress",
      stack: ["FastAPI", "GPT-4o", "Firebase"],
      highlights: [
        "Multilingual scam-call detection covering Hindi, English, and Hinglish.",
        "FastAPI backend pipeline integrated with GPT-4o reasoning.",
        "Firebase powering storage and real-time alert workflows.",
      ],
    },
    {
      id: "netra",
      number: "03",
      category: "Smart India Hackathon",
      title: "Netra",
      description:
        "Links evidence across criminal cases. React, Cytoscape.js and FastAPI, on synthetic data.",
      color: "#3c3d32",
      image: "/images/netra.jpg",
      imageAlt: "Netra project screenshot",
      status: "SIH Project",
      stack: ["React", "Cytoscape.js", "FastAPI"],
      highlights: [
        "Interactive evidence-linking graph across criminal cases using synthetic data.",
        "Built the graph visualization experience with React and Cytoscape.js.",
        "Connected to a FastAPI service for structured case queries.",
      ],
    },
    {
      id: "fit-sense",
      number: "04",
      category: "Mobile app",
      title: "Fit Sense",
      description:
        "Social fitness and fashion, built with React Native and computer vision.",
      color: "#47302a",
      image: "/images/fit-sense.jpg",
      imageAlt: "Fit Sense project screenshot",
      status: "Mobile App",
      stack: ["React Native", "Computer Vision"],
      highlights: [
        "Combines social fitness and fashion in a mobile-first experience.",
        "Built with React Native for cross-platform usability.",
        "Integrates computer vision features into core user flows.",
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
      role: "",
      period: "",
      description:
        "Redesigned the Contact page and fixed its custom field setup.",
      highlights: [
        "Redesigned the Contact page layout for clearer usability and visual polish.",
        "Debugged and fixed the custom field setup to ensure reliable submissions.",
      ],
      tags: ["Contact Page Redesign", "Custom Fields Fix", "UI Polish"],
      beforeImage: "/images/sociallords-before.jpg",
      afterImage: "/images/sociallords-after.jpg",
    },
  ] as ExperienceItem[],
  contact: {
    heading: "Merge me into your team.",
    subtitle: "Open to software development internships and roles.",
  },
};
