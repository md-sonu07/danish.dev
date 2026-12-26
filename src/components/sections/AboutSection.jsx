import aboutImg from "../../assets/image.webp";
import { profileData } from "../../data/portfolioData";
import { useReveal } from "../../hooks/useReveal";

export default function AboutSection() {
  const [leftRef, leftClass] = useReveal();
  const [rightRef, rightClass] = useReveal();

  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <div ref={leftRef} className={leftClass}>
          <p className="eyebrow">03 / About</p>
          <h2 className="section-title">
            Background &amp; <span className="ital">journey.</span>
          </h2>
          <figure className="about-photo">
            <img
              src={aboutImg}
              alt={`${profileData.name} (${profileData.alternateName}) smiling portrait`}
              width="800"
              height="800"
              loading="lazy"
              decoding="async"
            />
          </figure>
          <div className="stats-strip">
            {profileData.stats.map((stat) => (
              <div className="stat" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div ref={rightRef} className={rightClass}>
          <p className="about-bio">
            I&rsquo;m <strong>{profileData.name}</strong> (also known as{" "}
            <strong>{profileData.alternateName}</strong>), a <strong>Software Engineer</strong>, full-stack developer, and BCA student from Araria, Bihar. I build clean, reliable web applications end to end &mdash; from responsive React &amp; Next.js interfaces to secure Node.js / Django APIs and VPS deployments.
          </p>

          <div className="journey-list">
            {profileData.journey.map((item) => (
              <article className="j-row" key={item.title}>
                <div className="j-head">
                  <h3>{item.title}</h3>
                  <span className="j-date">{item.date}</span>
                </div>
                <p className="j-org">{item.org}</p>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
