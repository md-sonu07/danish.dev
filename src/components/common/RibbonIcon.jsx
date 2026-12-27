export default function RibbonIcon({ name }) {
  const base = {
    className: "ribbon-icon",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "React 19":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" transform="rotate(120 12 12)" />
        </svg>
      );
    case "Next.js 16":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M8.5 16V8.5l8 9.5" />
          <path d="M15.5 8.5v4" />
        </svg>
      );
    case "TypeScript":
      return (
        <svg {...base}>
          <rect x="3" y="3" width="18" height="18" rx="3.5" />
          <text
            x="12"
            y="16.2"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
            fontSize="9.8"
            fontWeight="800"
          >
            TS
          </text>
        </svg>
      );
    case "Node.js":
      return (
        <svg {...base}>
          <path d="M12 2.5 20.5 7.4v9.2L12 21.5 3.5 16.6V7.4L12 2.5Z" />
          <path d="M12 12v5.5M12 12 7.5 9.4M12 12l4.5-2.6" />
        </svg>
      );
    case "Express.js":
      return (
        <svg {...base}>
          <text
            x="12"
            y="15.8"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontSize="13.5"
            fontWeight="700"
            letterSpacing="-0.5"
          >
            ex
          </text>
        </svg>
      );
    case "NestJS":
      return (
        <svg {...base}>
          <path d="M12 3.2c4.4 0 8.2 3.3 8.2 7.8 0 5.3-3.7 9.8-8.2 9.8s-8.2-4.5-8.2-9.8c0-2.6 1.2-4.9 3.2-6.3" />
          <path d="M9.5 14.5c1.5 1.8 4.4 1.6 5.8-.5 1.3-2 .6-4.7-1.4-5.7" />
          <path d="M15.2 4.3 18.5 3l-.6 3.5" />
        </svg>
      );
    case "MongoDB":
      return (
        <svg {...base}>
          <path d="M12 2.8c3.6 3.6 5.6 7.1 5.6 10.6 0 3.7-2.2 6.2-5.6 7.8-3.4-1.6-5.6-4.1-5.6-7.8 0-3.5 2-7 5.6-10.6Z" />
          <path d="M12 7.5v13.7" />
        </svg>
      );
    case "Django REST":
      return (
        <svg {...base}>
          <rect x="3" y="3" width="18" height="18" rx="3.5" />
          <text
            x="12"
            y="16.1"
            textAnchor="middle"
            fill="currentColor"
            stroke="none"
            fontFamily="Georgia, serif"
            fontSize="11.2"
            fontWeight="700"
          >
            dj
          </text>
        </svg>
      );
    case "FastAPI":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.5" />
          <path d="M13 6.5 8.5 13h3.2l-.7 4.5L15.5 11h-3.2l.7-4.5Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Laravel":
      return (
        <svg {...base}>
          <path d="M4.5 7.5 8 5.5l3.5 2v4l-3.5 2-3.5-2v-4Z" />
          <path d="M12.5 12.5 16 10.5l3.5 2v4l-3.5 2-3.5-2v-4Z" />
          <path d="M8 13.5v4l4.5 2.5" />
          <path d="M11.5 11.5 16 14" />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg {...base}>
          <path d="M7.5 10.5C8.5 7.8 10.2 6.8 12.8 7.2c1.8.3 2.7 1.6 3.5 2.4.9.9 1.9 1.3 3.2.9-1 2.7-2.7 3.7-5.3 3.3-1.8-.3-2.7-1.6-3.5-2.4-.9-.9-1.9-1.3-3.2-.9Z" />
          <path d="M4.5 15.8c1-2.7 2.7-3.7 5.3-3.3 1.8.3 2.7 1.6 3.5 2.4.9.9 1.9 1.3 3.2.9-1 2.7-2.7 3.7-5.3 3.3-1.8-.3-2.7-1.6-3.5-2.4-.9-.9-1.9-1.3-3.2-.9Z" />
        </svg>
      );
    case "Docker":
      return (
        <svg {...base}>
          <path d="M4 13.5h15.5c-.4 3.5-2.8 6-7.5 6s-8-2.6-8-6Z" />
          <rect x="6.5" y="9.5" width="3" height="3" rx="0.4" />
          <rect x="10.2" y="9.5" width="3" height="3" rx="0.4" />
          <rect x="13.9" y="9.5" width="3" height="3" rx="0.4" />
          <rect x="10.2" y="5.8" width="3" height="3" rx="0.4" />
          <path d="M19.5 13.5c1.1-.2 1.8-.9 2-1.9" />
        </svg>
      );
    case "AWS":
      return (
        <svg {...base}>
          <path d="M6.5 14.5h11a3.2 3.2 0 0 0 .4-6.3 4.8 4.8 0 0 0-9.2-1.1A3.6 3.6 0 0 0 6.5 14.5Z" />
          <path d="M7 18c3 2.1 7 2.1 10 0" />
          <path d="m15.3 17.6 2 .2-.4 2" />
        </svg>
      );
    case "JWT & RBAC":
      return (
        <svg {...base}>
          <path d="M12 2.8 19.5 6v6c0 4.5-3.2 7.8-7.5 9.2C7.7 19.8 4.5 16.5 4.5 12V6L12 2.8Z" />
          <path d="m9 12 2.1 2.1 4.1-4.3" />
        </svg>
      );
    case "Razorpay":
      return (
        <svg {...base}>
          <path d="M13.5 3.5 7 14h4.5l-1.5 6.5L17.5 9.5H13l.5-6Z" />
        </svg>
      );
    case "GitHub Actions":
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="9.2" />
          <path d="m10 8.5 5.8 3.5-5.8 3.5v-7Z" fill="currentColor" stroke="none" />
        </svg>
      );
    case "Nginx & PM2":
      return (
        <svg {...base}>
          <path d="M12 2.8 20 7.4v9.2L12 21.2 4 16.6V7.4L12 2.8Z" />
          <path d="M8.8 15.6V8.4l6.4 7.2V8.4" />
        </svg>
      );
    default:
      return (
        <svg {...base}>
          <circle cx="12" cy="12" r="4" fill="currentColor" stroke="none" />
        </svg>
      );
  }
}
