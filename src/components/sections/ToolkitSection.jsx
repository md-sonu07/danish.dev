import { toolkitData, toolkitEcosystemData } from "../../data/portfolioData";
import { useReveal } from "../../hooks/useReveal";

function CategoryIcon({ type }) {
  const props = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "2",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (type) {
    case "frontend":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="16" rx="2" />
          <path d="M3 10h18" />
        </svg>
      );
    case "backend":
      return (
        <svg {...props}>
          <rect x="3" y="4" width="18" height="6" rx="1" />
          <rect x="3" y="14" width="18" height="6" rx="1" />
        </svg>
      );
    case "database":
      return (
        <svg {...props}>
          <ellipse cx="12" cy="5" rx="9" ry="3" />
          <path d="M3 5v14a9 3 0 0 0 18 0V5" />
        </svg>
      );
    case "security":
      return (
        <svg {...props}>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
        </svg>
      );
    case "languages":
      return (
        <svg {...props}>
          <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
        </svg>
      );
    case "ecosystem":
      return (
        <svg {...props}>
          <path d="M12 2l2.4 7.2H22l-6.1 4.4 2.3 7.2L12 16.4 5.8 20.8l2.3-7.2L2 9.2h7.6Z" />
        </svg>
      );
    default:
      return (
        <svg {...props}>
          <path d="M17.5 19a4.5 4.5 0 0 0 1-8.89A6 6 0 0 0 7 8a4 4 0 0 0-1 7.87" />
          <path d="M12 12v9M8 17l4-4 4 4" />
        </svg>
      );
  }
}

function ToolkitCard({ category }) {
  const [cardRef, cardClass] = useReveal();
  return (
    <article ref={cardRef} className={`tk-card ${cardClass}`}>
      <div className="tk-card-head">
        <div className="tk-title-wrap">
          <div className="tk-ico" aria-hidden="true">
            <CategoryIcon type={category.icon} />
          </div>
          <h3>{category.title}</h3>
        </div>
        <span className="tk-num">{category.num}</span>
      </div>
      <ul className="tk-list">
        {category.rows.map(([name, role]) => (
          <li className="tk-row" key={name}>
            <strong>{name}</strong>
            <span>{role}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

function ToolkitEcosystemBar({ data }) {
  const [barRef, barClass] = useReveal();
  return (
    <article ref={barRef} className={`tk-card tk-wide ${barClass}`}>
      <div className="tk-card-head">
        <div className="tk-title-wrap">
          <div className="tk-ico" aria-hidden="true">
            <CategoryIcon type={data.icon} />
          </div>
          <h3>{data.title}</h3>
        </div>
        <span className="tk-num">{data.num}</span>
      </div>
      <ul className="tk-list tk-wide-list">
        {data.items.map(([name, role]) => (
          <li className="tk-row" key={name}>
            <strong>{name}</strong>
            <span>{role}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function ToolkitSection() {
  const [headRef, headClass] = useReveal();

  return (
    <section id="toolkit" className="toolkit-band">
      <div className="container">
        <div ref={headRef} className={headClass}>
          <p className="eyebrow">02 / Toolkit</p>
          <h2 className="section-title">
            Skills &amp; <span className="ital">technologies.</span>
          </h2>
        </div>

        <div className="toolkit-grid">
          {toolkitData.map((category) => (
            <ToolkitCard key={category.num} category={category} />
          ))}
          <ToolkitEcosystemBar data={toolkitEcosystemData} />
        </div>
      </div>
    </section>
  );
}
