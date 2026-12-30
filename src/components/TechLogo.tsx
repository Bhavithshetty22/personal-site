"use client";

import React from "react";

interface TechLogoProps {
  name: string;
  accent: string;
}

/**
 * Crisp inline vector brand icons for every stack item.
 * Zero external CDN requests = fast load & reliable offline rendering.
 */
export function TechLogo({ name, accent }: TechLogoProps) {
  switch (name) {
    case "JavaScript":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#F7DF1E" />
          <path d="M13.3 17.7c.4.7.9 1.2 1.8 1.2.8 0 1.3-.4 1.3-.9 0-.6-.5-.9-1.4-1.3l-.5-.2c-1.4-.6-2.3-1.3-2.3-2.9 0-1.4 1.1-2.5 2.8-2.5 1.2 0 2.1.4 2.7 1.5l-1.5.9c-.3-.6-.7-.8-1.2-.8-.6 0-.9.3-.9.8 0 .5.3.8 1.2 1.1l.5.2c1.6.7 2.5 1.4 2.5 3 0 1.7-1.4 2.7-3.2 2.7-1.8 0-2.9-.8-3.5-1.9l1.7-.9zm-6.1.2c.3.6.6 1 1.3 1 .7 0 1.1-.3 1.1-1.3v-6.4h2v6.5c0 2.1-1.2 3-3 3-1.6 0-2.6-.8-3.1-1.8l1.7-1z" fill="#000" />
        </svg>
      );
    case "React":
    case "React Native":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.2" fill="#61DAFB" />
          <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
          <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.4" />
        </svg>
      );
    case "Next.js":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#fff" />
          <path d="M8.5 16.2V7.8l8.8 10.8" stroke="#111" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="15.4" y1="7.8" x2="15.4" y2="12.8" stroke="#111" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35.98 1 2.09 2.15 4.59 2.15 2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C15.61 7.15 14.5 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.3.74 1.91 1.35C8.39 16.85 9.5 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.3-.74-1.91-1.35C10.61 13.15 9.5 12 7 12z" fill="#38BDF8" />
        </svg>
      );
    case "GSAP":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#0AE448" />
          <path d="M15.8 8.8c-.9-.9-2.2-1.4-3.7-1.4-2.8 0-4.7 2-4.7 4.7s1.8 4.6 4.6 4.6c2.4 0 4.2-1.4 4.4-3.8h-4.1v-2.1h6.6c.1.4.1.9.1 1.4 0 4-2.7 6.8-7 6.8-4 0-7.1-2.9-7.1-6.9s3.1-7 7.2-7c2.1 0 3.9.7 5.2 2l-1.5 1.7z" fill="#0E100F" />
        </svg>
      );
    case "Framer Motion":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path d="M4 5l8 7-8 7V5z" fill="#8B5CF6" />
          <path d="M20 5l-8 7 8 7V5z" fill="#6366F1" />
          <path d="M4 19l8-7 8 7-8-2.5L4 19z" fill="#A78BFA" />
        </svg>
      );
    case "Node.js":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <polygon points="12,2 21,7 21,17 12,22 3,17 3,7" fill="#5FA04E" />
          <polygon points="12,2 21,7 21,17 12,22" fill="#4A8A3B" />
        </svg>
      );
    case "Express":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect width="24" height="24" rx="4" fill="#fff" />
          <text x="12" y="15.8" textAnchor="middle" fontSize="11" fontWeight="700" fill="#111">ex</text>
        </svg>
      );
    case "FastAPI":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#009688" />
          <path d="M13 4.5L7.5 13h4l-1 6.5L16.5 11h-4l.5-6.5z" fill="#fff" />
        </svg>
      );
    case "Firebase":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path d="M5 17.5L7.8 3.6c.1-.5.8-.6 1-.1L11.5 9 5 17.5z" fill="#FFA000" />
          <path d="M5 17.5l9.4-8.2 1.9-3.7c.3-.5 1-.4 1.1.2L19 17.5l-7 4-7-4z" fill="#FFCA28" />
          <path d="M5 17.5l7-6.3 7 6.3-7 4-7-4z" fill="#F57C00" fillOpacity="0.85" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <path d="M12 2.5C12 2.5 7 8 7 13.2c0 3.2 2.2 5.7 4.5 6.4v2h1v-2c2.3-.7 4.5-3.2 4.5-6.4C17 8 12 2.5 12 2.5z" fill="#47A248" />
          <line x1="12" y1="6.5" x2="12" y2="19.5" stroke="#fff" strokeOpacity="0.5" strokeWidth="1" />
        </svg>
      );
    case "MySQL":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <ellipse cx="12" cy="6.5" rx="7.5" ry="3" fill="#4479A1" />
          <path d="M4.5 6.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" fill="none" stroke="#00758F" strokeWidth="1.6" />
          <path d="M4.5 11.5v5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5" fill="none" stroke="#F29111" strokeWidth="1.6" />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <circle cx="12" cy="12" r="10.5" fill="#336791" />
          <text x="12" y="15.5" textAnchor="middle" fontSize="9" fontWeight="700" fill="#fff">PG</text>
        </svg>
      );
    case "Prisma":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" aria-hidden="true">
          <path d="M12.2 3L4.5 16.8l5.1 4.2 9.9-3L12.2 3z" stroke="#fff" strokeWidth="1.6" strokeLinejoin="round" />
          <line x1="12.2" y1="3" x2="9.6" y2="21" stroke="#fff" strokeWidth="1.4" />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="4" y="4" width="16" height="16" rx="2.5" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="12" cy="8.2" r="1.4" fill="#fff" />
          <circle cx="12" cy="15.8" r="1.4" fill="#fff" />
          <circle cx="15.6" cy="11.8" r="1.4" fill="#fff" />
          <line x1="12" y1="8.2" x2="12" y2="15.8" stroke="#fff" strokeWidth="1.3" />
          <line x1="12" y1="8.2" x2="15.6" y2="11.8" stroke="#fff" strokeWidth="1.3" />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <rect x="4" y="10" width="3" height="2.6" fill="#fff" />
          <rect x="7.8" y="10" width="3" height="2.6" fill="#fff" />
          <rect x="11.6" y="10" width="3" height="2.6" fill="#fff" />
          <rect x="7.8" y="6.8" width="3" height="2.6" fill="#fff" />
          <rect x="11.6" y="6.8" width="3" height="2.6" fill="#fff" />
          <path d="M2.5 13.5h15.2c1.4 0 2.6-.5 3.3-1.4-.2 3.8-3 6.9-7.8 6.9H7.8c-3.1 0-5.1-2-5.3-5.5z" fill="#fff" />
        </svg>
      );
    case "AWS":
      return (
        <svg viewBox="0 0 24 24" className="w-6 h-6" aria-hidden="true">
          <text x="12" y="13" textAnchor="middle" fontSize="8.5" fontWeight="700" fill="#fff">AWS</text>
          <path d="M4.5 16.5c4.2 3 10.8 3 15 0" fill="none" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M18.2 15.6l1.7.8-.6 1.8" fill="none" stroke="#FF9900" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <span
          className="w-6 h-6 rounded grid place-items-center text-[10px] font-bold text-black"
          style={{ backgroundColor: accent }}
        >
          {name.slice(0, 2)}
        </span>
      );
  }
}
