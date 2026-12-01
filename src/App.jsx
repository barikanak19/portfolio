import { useEffect, useRef, useState } from "react";
import { DATA } from "./data.js";

const SKILL_LOGOS = {
  "JavaScript": "https://cdn.simpleicons.org/javascript/F7DF1E",
  "Python": "https://cdn.simpleicons.org/python/3776AB",
  "Java": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  "C": "https://cdn.simpleicons.org/c/A8B9CC",
  "C#": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg",
  "C++": "https://cdn.simpleicons.org/cplusplus/00599C",
  "HTML5": "https://cdn.simpleicons.org/html5/E34F26",
  "CSS3": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg",
  "TypeScript": "https://cdn.simpleicons.org/typescript/3178C6",
  "React": "https://cdn.simpleicons.org/react/61DAFB",
  "Angular": "https://cdn.simpleicons.org/angular/DD0031",
  "Next.js": "https://cdn.simpleicons.org/nextdotjs/FFFFFF",
  "Node.js": "https://cdn.simpleicons.org/nodedotjs/339933",
  "Express.js": "https://cdn.simpleicons.org/express/FFFFFF",
  "MySQL": "https://cdn.simpleicons.org/mysql/4479A1",
  "MongoDB": "https://cdn.simpleicons.org/mongodb/47A248",
  "Tableau": "https://api.iconify.design/logos/tableau-icon.svg",
  "Jupyter Notebook": "https://cdn.simpleicons.org/jupyter/F37626",
  "Excel": "https://api.iconify.design/file-icons/microsoft-excel.svg?color=%23217346",
  "Google Sheets": "https://cdn.simpleicons.org/googlesheets/34A853",
  "REST APIs": "https://api.iconify.design/carbon/api.svg?color=%23d4d4d8",
  "React Native": "https://cdn.simpleicons.org/react/61DAFB",
  "Flutter": "https://cdn.simpleicons.org/flutter/02569B",
  "Dart": "https://cdn.simpleicons.org/dart/0175C2",
  "Git": "https://cdn.simpleicons.org/git/F05032",
  "GitHub": "https://cdn.simpleicons.org/github/FFFFFF",
  "VS Code": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg",
  "Cursor": "https://cdn.simpleicons.org/cursor/FFFFFF",
  "Postman": "https://cdn.simpleicons.org/postman/FF6C37",
  "Vercel": "https://cdn.simpleicons.org/vercel/FFFFFF",
  "Render": "https://cdn.simpleicons.org/render/46E3B7",
  "Railway": "https://cdn.simpleicons.org/railway/FFFFFF",
  "Claude": "https://cdn.simpleicons.org/claude/D97757",
  "Gemini": "https://cdn.simpleicons.org/googlegemini/8E75B2",
  "ChatGPT": "https://api.iconify.design/thesvg-color/openai-chatgpt.svg",
  "Perplexity": "https://cdn.simpleicons.org/perplexity/20B8CD",
  "Lovable": "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/lovable/lovable-original.svg",
  "DeepSeek": "https://cdn.simpleicons.org/deepseek/4D6BFE",
  "Copilot": "https://cdn.simpleicons.org/githubcopilot/FFFFFF",
  "Kiro": "https://api.iconify.design/logos/kiro.svg",
  "Devin": "https://api.iconify.design/logos/devin.svg",
  "Manus": "https://api.iconify.design/thesvg-color/manus-dark.svg",
};

const PROFILE_LOGOS = {
  "GitHub": SKILL_LOGOS.GitHub,
  "LinkedIn": "https://api.iconify.design/logos/linkedin-icon.svg",
};

function Reveal({ as: Tag = "div", className = "", children }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) { setOn(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref} className={`reveal${on ? " in" : ""} ${className}`.trim()}>{children}</Tag>;
}

function Nav() {
  const [open, setOpen] = useState(false);
  const items = [["skills", "Skills"], ["experience", "Experience"], ["projects", "Projects"], ["contact", "Contact"]];
  return (
    <header className="nav">
      <div className="wrap">
        <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
        <nav aria-label="Primary">
          <ul className={open ? "open" : ""}>
            {items.map(([id, label]) => (
              <li key={id}><a href={`#${id}`} onClick={() => setOpen(false)}>{label}</a></li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  const facts = [["Based in", "Mumbai, India"], ["Studying", "B.Sc. IT, University of Mumbai"], ["Graduating", "2027"]];
  return (
    <section className="hero" id="top">
      <div className="wrap">
        <a href="#top" className="logo hero-brand" aria-label="Kanak Bari home">
          <img className="logo-avatar" src="/favicon.jpeg" alt="" width="64" height="64" />
          <span className="logo-copy">
            <h1 className="logo-name">KANAK BARI</h1>
            <span className="logo-handle">@barikanak19</span>
          </span>
        </a>
        <p className="role">Full-Stack Developer, MERN-Stack</p>
        <p className="lead">I like building things, figuring out how they work, and making them work better. I turn ideas into real, usable applications, solve problems along the way, and keep exploring new technologies. I'm currently studying IT and building full-stack projects with authentication, admin tools and reporting.</p>
        <div className="cta">
          <a className="btn" href={DATA.resume} target="_blank" rel="noopener noreferrer">
            <svg className="btn-icon" aria-hidden="true" focusable="false" viewBox="0 0 24 24">
              <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 17v4h14v-4" />
            </svg>
            Download CV
          </a>
          <a className="btn" href="#projects">See my projects</a>
          <a className="btn" href="#contact">Get in touch</a>
        </div>
        
        <ul className="facts" style={{ marginTop: "3rem" }}>
          {facts.map(([k, v]) => <li key={k}><span>{k}</span><strong>{v}</strong></li>)}
        </ul>
      </div>
    </section>
  );
}

function Section({ id, title, children }) {
  return (
    <section className="block" id={id}>
      <div className="wrap">
        <Reveal><h2>{title}</h2></Reveal>
        {children}
      </div>
    </section>
  );
}

function About() {
  const facts = [["Based in", "Mumbai, India"], ["Studying", "B.Sc. IT, University of Mumbai"], ["Graduating", "2027"]];
  return (
    <Section id="about" title="About">
      <Reveal className="about">
        <p>I like building things, figuring out how they work, and making them work better. I turn ideas into real, usable applications, solve problems along the way, and keep exploring new technologies. I’m currently studying IT and building full-stack projects with authentication, admin tools and reporting.</p>
        <ul className="facts">
          {facts.map(([k, v]) => <li key={k}><span>{k}</span><strong>{v}</strong></li>)}
        </ul>
      </Reveal>
    </Section>
  );
}

function ProfileLinks() {
  return (
    <Section id="profile" title="Profile">
      <Reveal className="profile-box">
        <div className="profile-grid">
          {DATA.profileHighlights.map((item) => (
            <a className="profile-card" key={item.label} href={item.url} target="_blank" rel="noopener noreferrer">
              <span><ProfileIcon name={item.label} />{item.label}</span>
              <strong>{item.value}</strong>
            </a>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function ProfileIcon({ name }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logo = PROFILE_LOGOS[name];

  return logo && !logoFailed ? (
    <img
      className="profile-card-icon"
      src={logo}
      alt={`${name} logo`}
      width="18"
      height="18"
      loading="lazy"
      decoding="async"
      onError={() => setLogoFailed(true)}
    />
  ) : (
    <span className="profile-icon-fallback" aria-hidden="true">{name.slice(0, 1)}</span>
  );
}

function SkillChip({ name }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logo = SKILL_LOGOS[name];

  return (
    <span className="chip">
      {logo && !logoFailed ? (
        <img
          className={`chip-icon${name === "Devin" ? " chip-icon-invert" : ""}`}
          src={logo}
          alt={`${name} logo`}
          width="18"
          height="18"
          loading="lazy"
          decoding="async"
          onError={() => setLogoFailed(true)}
        />
      ) : (
        <span className="chip-icon-fallback" aria-hidden="true" />
      )}
      <span>{name}</span>
    </span>
  );
}

function Skills() {
  return (
    <Section id="skills" title="Skills">
      <Reveal className="skills">
        {DATA.skills.map(([group, list]) => (
          <div key={group}>
            <h3>{group}</h3>
            <div className="chips">{list.map((name) => <SkillChip key={name} name={name} />)}</div>
          </div>
        ))}
      </Reveal>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Reveal>
        <ol className="timeline">
          {DATA.jobs.map((j) => (
            <li key={j.t}>
              <h3>{j.t}</h3>
              <p className="meta">{j.o} · {j.d}</p>
              <ul className="pts">{j.p.map((x) => <li key={x}>{x}</li>)}</ul>
            </li>
          ))}
        </ol>
      </Reveal>
    </Section>
  );
}

function Project({ p }) {
  const [open, setOpen] = useState(false);
  return (
    <article className="card">
      <h3>{p.n}</h3>
      <p className="meta">{p.s.join(", ")}</p>
      <p style={{ margin: 0 }}>{p.d}</p>
      <div className={`more${open ? " open" : ""}`}>
        <div><ul className="pts">{p.p.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </div>
      <div className="row2">
        <button className="link-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "Hide details" : "Show details"}</button>
        <a className="btn primary" href={p.live} target="_blank" rel="noopener noreferrer">Live</a>
        <a className="btn" href={p.github} target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" title="Projects">
      <Reveal className="projects">
        {DATA.projects.map((p) => <Project key={p.n} p={p} />)}
      </Reveal>
      <Reveal className="project-highlights">
        <div className="repo-list">
          <h3>GitHub highlights</h3>
          <ul>
            {DATA.githubRepos.map((repo) => (
              <li key={repo.name}>
                <a href={repo.url} target="_blank" rel="noopener noreferrer">{repo.name}</a>
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}

function Education() {
  const { education } = DATA;
  return (
    <Section id="education" title="Education">
      <Reveal className="edu">
        <div className="edu-header">
          <div>
            <h3>{education.program}</h3>
            <p className="meta">{education.college} · {education.period}</p>
          </div>
          <div className="edu-tag">Result: {education.overall.result}</div>
        </div>

        <div className="edu-summary">
          <div>
            <span>Overall CGPA</span>
            <strong>{education.overall.cgp}</strong>
          </div>
          <div>
            <span>Overall Grade</span>
            <strong>{education.overall.grade}</strong>
          </div>
          <div>
            <span>Overall %</span>
            <strong>{education.overall.percentage}</strong>
          </div>
          <div>
            <span>Credits</span>
            <strong>{education.overall.credits}</strong>
          </div>
        </div>

        <div className="semester-grid">
          {education.semesters.map((item) => (
            <article key={item.sem} className="semester-card">
              <h4>{item.sem}</h4>
              <div className="semester-metrics">
                <div><span>Credits</span><strong>{item.credits}</strong></div>
                <div><span>SGPA</span><strong>{item.sgpa}</strong></div>
                <div><span>Grade</span><strong>{item.grade}</strong></div>
                <div><span>%</span><strong>{item.percentage}</strong></div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" title="Let’s Connect">
      <Reveal className="contact">
        <a className="email-link" href={`mailto:${DATA.email}`}>{DATA.email}</a>
        <div className="cta">
          <a className="btn primary" href="tel:+917249415485">{DATA.phone}</a>
          <a className="btn" href={DATA.links.linkedin}>LinkedIn</a>
          <a className="btn" href={DATA.links.github}>GitHub</a>
        </div>
      </Reveal>
    </Section>
  );
}

export default function App() {
  return (
    <>
      <Nav />
      <main>
        <Hero /><ProfileLinks /><Skills /><Experience /><Projects /><Education /><Contact />
      </main>
      <footer><div className="wrap">Crafted By Kanak Bari © 2026</div></footer>
    </>
  );
}
