import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Code2,
  ExternalLink,
  Github,
  Globe2,
  Mail,
  Menu,
  Terminal,
  X,
  Linkedin,
  Database,
  PanelsTopLeft,
  Users,
  Sparkles,
} from "lucide-react";

type Certificate = {
  title: string;
  type: string;
  src: string | null;
  alt: string;
};

type Project = {
  slug: string;
  title: string;
  category: string;
  description: string;
  details: string[];
  team?: string;
  role?: string;
  tech: string[];
  repository?: string;
  live?: string;
  liveLabel?: string;
  githubOwner?: string;
  visual: "legacy" | "mohar";
};

type PublicRepository = {
  name: string;
  full_name: string;
  html_url: string;
  description: string | null;
  language: string | null;
};

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Achievements", "achievements"],
  ["Certificates", "certificates"],
  ["Contact", "contact"],
] as const;

const certificates: Certificate[] = [
  {
    title: "Future Forge Hackathon 2026",
    type: "Certificate of Participation",
    src: "/certificates/future-forge-2026.jpg",
    alt: "Original Future Forge Hackathon 2026 Certificate of Participation awarded to Khushboo Varshney as Team Lead.",
  },
  {
    title: "CodeNova India 2026",
    type: "Certificate of Merit",
    src: "/certificates/codenova-india-2026.jpg",
    alt: "Original CodeNova India 2026 Certificate of Merit issued to Khushboo Varshney, National Finalist and 5th Rank.",
  },
  {
    title: "Legacy Portal Injector",
    type: "Certificate of Appreciation",
    src: null,
    alt: "Original Legacy Portal Injector certificate image not yet provided",
  },
];

const projects: Project[] = [
  {
    slug: "legacy-portal-injector",
    title: "Legacy Portal Injector",
    category: "AI / Technology / Legacy System Modernization",
    description:
      "An Agent Hackathon 2026 concept exploring how intelligent digital transformation and thoughtful UX can modernize legacy admission portal experiences.",
    details: [
      "Explores improving existing admission portal experiences through modern technology and user-centered interface design.",
      "Work included UI/UX design, presenting the project, collaborating with the team, and communicating the project concept.",
    ],
    team: "Team Starco",
    role: "Presenter and UI/UX Designer",
    tech: [],
    visual: "legacy",
  },
  {
    slug: "mohar",
    title: "Mohar",
    category: "Web Development / Backend Development",
    description:
      "A human-controlled brand-governance review desk that checks ads, posts, emails, SMS, web copy, and PDFs against approved guidelines, facts, terminology, and visual identity.",
    details: [
      "Combines deterministic checks with AI-assisted findings that cite rules and suggest fixes; a person makes the final approval.",
      "Public repository identifies Khushboo Varshney as an AI / ML team contributor on The Spider’s Little Birds. Repository metadata reports Python; the supplied project brief also names FastAPI and PostgreSQL.",
    ],
    team: "The Spider’s Little Birds",
    role: "AI / ML (as listed in the public repository README)",
    tech: ["Python", "FastAPI", "PostgreSQL"],
    repository: "https://github.com/minermob25-tech/Mohar",
    live: "https://mohar-694m.onrender.com",
    liveLabel: "Live Project",
    githubOwner: "minermob25-tech",
    visual: "mohar",
  },
];

function SectionHeading({
  number,
  eyebrow,
  title,
  note,
  headingId,
}: {
  number: string;
  eyebrow: string;
  title: string;
  note?: string;
  headingId: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading__meta">
        <span className="section-number">{number}</span>
        <span className="eyebrow">{eyebrow}</span>
      </div>
      <div className="section-heading__main">
        <h2 id={headingId}>{title}</h2>
        {note && <p>{note}</p>}
      </div>
    </div>
  );
}

function ProjectArtwork({ project }: { project: Project }) {
  if (project.visual === "legacy") {
    return (
      <div className="project-art project-art--legacy" aria-label="Decorative Legacy Portal Injector project artwork">
        <span className="project-art__glow" />
        <div className="legacy-screen">
          <div className="legacy-screen__top"><i /><i /><i /><span>ADMISSIONS PORTAL / CONCEPT</span></div>
          <div className="legacy-screen__body">
            <span className="legacy-screen__eyebrow">A better way forward</span>
            <b>Modernizing<br />legacy systems.</b>
            <span className="legacy-screen__line" /><span className="legacy-screen__line legacy-screen__line--short" />
            <span className="legacy-screen__button">Explore concept <ArrowRight size={10} /></span>
          </div>
        </div>
        <span className="project-art__caption">UI / UX · CONCEPT VISUAL</span>
      </div>
    );
  }
  return (
    <div className="project-art project-art--mohar" aria-label="Decorative brand governance project artwork">
      <span className="project-art__glow" />
      <div className="mohar-board">
        <div className="mohar-board__head"><span><i /> MOHAR / REVIEW DESK</span><span className="mohar-board__status">● REVIEW READY</span></div>
        <div className="mohar-board__content">
          <div className="mohar-board__sidebar"><span /><span /><span /><span /></div>
          <div className="mohar-board__main"><small>BRAND GOVERNANCE</small><b>Review with<br />confidence.</b><div className="mohar-board__rows"><i /><i /><i /></div></div>
          <div className="mohar-board__check"><Sparkles size={14} /><span>RULE CHECK</span><b>Guidelines<br />matched</b><i /></div>
        </div>
      </div>
      <span className="project-art__caption">BRAND GOVERNANCE · LIVE PROJECT</span>
    </div>
  );
}

function HangingLamp({ isOn, onToggle }: { isOn: boolean; onToggle: () => void }) {
  const label = isOn ? "Turn lamp off" : "Turn lamp on";
  return (
    <div className={`hanging-lamp${isOn ? " is-on" : ""}`}>
      <span className="lamp-chain" aria-hidden="true" />
      <button className="lamp-control" type="button" onClick={onToggle} aria-label={label} aria-pressed={isOn} title={label}>
        <svg viewBox="0 0 66 82" aria-hidden="true" focusable="false">
          <path className="lamp-wire" d="M33 0v21" />
          <path className="lamp-shade" d="M18 23h30l9 28H9l9-28Z" />
          <path className="lamp-rim" d="M9 51h48" />
          <path className="lamp-bulb" d="M27 52h12l-3 9h-6l-3-9Z" />
          <path className="lamp-stem" d="M30 61h6v5h-6zM26 67h14v4H26z" />
          <circle className="lamp-cap" cx="33" cy="74" r="3" />
        </svg>
      </button>
      <button className="lamp-pull" type="button" onClick={onToggle} aria-label={`${label} using the pull chain`} aria-pressed={isOn}>
        <span className="lamp-pull__cord" aria-hidden="true" /><span className="lamp-pull__handle" aria-hidden="true" />
      </button>
      <span className="lamp-caption" aria-hidden="true">{isOn ? "GLOW ON" : "LIGHT"}</span>
    </div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [lampOn, setLampOn] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedCertificate, setSelectedCertificate] =
    useState<Certificate | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [repositories, setRepositories] = useState<PublicRepository[]>([]);
  const [reposState, setReposState] = useState<"loading" | "success" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch("https://api.github.com/users/Khushboo-com/repos?per_page=100&sort=updated", {
      headers: { Accept: "application/vnd.github+json" },
      signal: controller.signal,
    })
      .then((response) => {
        if (!response.ok) throw new Error("GitHub repository request failed");
        return response.json() as Promise<PublicRepository[]>;
      })
      .then((data) => {
        setRepositories(Array.isArray(data) ? data.filter((repo) => !repo.name.startsWith(".")) : []);
        setReposState("success");
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === "AbortError") return;
        setReposState("error");
      });
    return () => controller.abort();
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-24% 0px -58% 0px", threshold: [0, 0.15, 0.4, 0.7] },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const target = (event.target as HTMLElement).closest<HTMLElement>(
        ".skill-card, .project-card--featured, .certificate-card, .contact-card, .github-repo",
      );
      if (!target) return;
      const bounds = target.getBoundingClientRect();
      target.style.setProperty("--pointer-x", `${event.clientX - bounds.left}px`);
      target.style.setProperty("--pointer-y", `${event.clientY - bounds.top}px`);
    };
    document.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => document.removeEventListener("pointermove", onPointerMove);
  }, []);

  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>(
      ".section-heading, .about-portrait, .about-lede, .about-copy, .skill-card, .project-card--featured, .github-repo, .timeline-item, .certificate-card, .contact-card",
    );
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-revealed"));
      return;
    }

    targets.forEach((target, index) => {
      target.classList.add("reveal-on-scroll");
      target.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 75}ms`);
    });
    document.documentElement.classList.add("has-scroll-reveal");
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -48px 0px" },
    );
    targets.forEach((target) => revealObserver.observe(target));
    return () => {
      revealObserver.disconnect();
      document.documentElement.classList.remove("has-scroll-reveal");
    };
  }, []);

  useEffect(() => {
    if (!selectedCertificate && !selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedCertificate(null);
        setSelectedProject(null);
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
    };
  }, [selectedCertificate, selectedProject]);

  const closeMenu = () => setMenuOpen(false);
  const closeModal = () => {
    setSelectedCertificate(null);
    setSelectedProject(null);
  };

  return (
    <div className={`portfolio-site${lampOn ? " lamp-is-on" : ""}`}>
      <header className="site-header">
        <div className="nav-shell">
          <a className="wordmark" href="#home" onClick={closeMenu} aria-label="Khushboo Varshney, home">
            <span className="wordmark__mark">KV</span>
            <span className="wordmark__name">Khushboo Varshney</span>
          </a>
          <button className="menu-toggle" type="button" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <nav id="primary-navigation" className={`primary-nav${menuOpen ? " is-open" : ""}`} aria-label="Main navigation">
            {navItems.map(([label, id]) => <a key={id} href={`#${id}`} className={activeSection === id ? "is-active" : ""} aria-current={activeSection === id ? "location" : undefined} onClick={closeMenu}>{label}</a>)}
          </nav>
        </div>
      </header>

      <main>
        <section className={`hero${lampOn ? " lamp-is-on" : ""}`} id="home" aria-labelledby="hero-title">
          <div className="hero__image" aria-hidden="true" /><div className="hero__shade" aria-hidden="true" /><div className="hero__grain" aria-hidden="true" />
          <HangingLamp isOn={lampOn} onToggle={() => setLampOn((on) => !on)} />
          <div className="hero__content page-width"><div className="hero__copy">
            <p className="hero__intro"><span className="small-rule" /> Hello, I’m</p>
            <h1 id="hero-title">Khushboo<br /><em>Varshney</em><span className="hero__period">.</span></h1>
            <p className="hero__roles">Aspiring Developer <span>·</span> Creative Thinker <span>·</span> Technology Enthusiast</p>
            <p className="hero__statement">Building Thoughtful Digital Experiences <em>Through Code and Creativity.</em></p>
            <p className="hero__description">I am a first-year B.Tech CSE student exploring the world of programming, technology, and creative problem-solving. I enjoy learning new concepts, developing my coding skills, and participating in collaborative technology experiences.</p>
            <div className="hero__actions"><a className="button button--primary" href="#projects">Explore My Work <ArrowUpRight size={16} /></a><a className="button button--quiet" href="#contact">Get In Touch <ArrowRight size={15} /></a></div>
            <div className="hero__socials" aria-label="Social links"><a href="https://github.com/Khushboo-com" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ExternalLink size={11} /></a><span className="social-divider" /><a href="https://www.linkedin.com/in/khushboo-varshney" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ExternalLink size={11} /></a></div>
          </div><div className="hero__side-note" aria-hidden="true"><span className="side-note__line" /><span>Curiosity, coded.</span><span className="side-note__index">01 — 07</span></div><a className="scroll-cue" href="#about" aria-label="Scroll to about section"><span>Scroll to discover</span><ArrowDown size={14} /></a></div><div className="hero__caption" aria-hidden="true">A thoughtful start, shaped by curiosity</div>
        </section>

        <section className="about section section--ruled" id="about" aria-labelledby="about-title"><div className="page-width">
          <SectionHeading number="01" eyebrow="A little about me" title="Behind the Code" note="A foundation in progress, built one idea at a time." headingId="about-title" />
          <div className="about-grid"><figure className="about-portrait"><div className="about-portrait__frame"><img src="/images/khushboo-varshney.jpg" alt="Portrait of Khushboo Varshney wearing glasses and a light patterned hoodie." loading="lazy" /><span className="about-portrait__index">KV — 01</span></div><figcaption className="about-portrait__caption"><span>Khushboo Varshney</span><small>First-year B.Tech CSE student</small></figcaption></figure>
            <div className="about-lede"><span className="quote-mark">“</span><p>Technology is a place to <em>keep asking</em> what could be better.</p><div className="about-lede__signature"><span className="signature-line" /> Khushboo Varshney</div></div>
            <div className="about-copy"><p>Hello! I am Khushboo Varshney, a first-year B.Tech Computer Science and Engineering student with an interest in programming, technology, and creative digital experiences.</p><p>I am currently building my programming foundation and exploring how technology can be used to create meaningful solutions. I am learning C programming and HTML, and I am familiar with Python.</p><p>I believe in learning through experimentation, understanding concepts, collaborating with others, and continuously improving my technical abilities. My interest in hackathons gives me opportunities to experience teamwork, innovation, and real-world problem-solving.</p><div className="quality-list" aria-label="Personal qualities"><span>Continuous learner</span><span>Creative thinker</span><span>Technology enthusiast</span><span>Collaborative teammate</span><span>Problem-solving mindset</span></div></div>
          </div></div></section>

        <section className="skills section" id="skills" aria-labelledby="skills-title"><div className="page-width"><SectionHeading number="02" eyebrow="Tools in my toolkit" title="Technologies I’m Exploring" note="Learning by doing, with plenty more ahead." headingId="skills-title" /><div className="skills-grid">
          <article className="skill-card"><div className="skill-card__top"><span className="skill-icon"><Terminal size={21} /></span><span className="skill-index">01 / LANGUAGE</span></div><h3>C Programming</h3><p>Learning the fundamentals of programming, logic, and structured problem-solving.</p><div className="skill-card__bottom"><span className="status-dot" /> Currently learning</div></article>
          <article className="skill-card"><div className="skill-card__top"><span className="skill-icon skill-icon--outline">&lt;/&gt;</span><span className="skill-index">02 / WEB</span></div><h3>HTML5</h3><p>Learning how to build clear, meaningful structures for the web.</p><div className="skill-card__bottom"><span className="status-dot" /> Currently learning</div></article>
          <article className="skill-card"><div className="skill-card__top"><span className="skill-icon"><Braces size={22} /></span><span className="skill-index">03 / LANGUAGE</span></div><h3>Python</h3><p>A language I’m familiar with, and one I’m keen to keep exploring.</p><div className="skill-card__bottom"><span className="status-dot status-dot--muted" /> Familiar</div></article>
        </div><div className="skills-footnote"><span className="tiny-diamond" /> Skills shown reflect my current learning journey—not proficiency ratings.</div></div></section>

        <section className="projects section section--maroon" id="projects" aria-labelledby="projects-title"><div className="page-width">
          <SectionHeading number="03" eyebrow="Selected work" title="Learning Through Building" note="Two collaborations exploring thoughtful technology and better digital experiences." headingId="projects-title" />
          <div className="project-grid project-grid--featured">{projects.map((project, index) => <article className="project-card project-card--featured" key={project.slug}>
            <button className="project-card__open" type="button" onClick={() => setSelectedProject(project)} aria-label={`Open project details for ${project.title}`}><ProjectArtwork project={project} /></button>
            <div className="project-card__body"><div className="project-card__eyebrow"><span>PROJECT {String(index + 1).padStart(2, "0")}</span><span>{project.category}</span></div><h3>{project.title}</h3><p>{project.description}</p>
              {project.role && <p className="project-role"><b>Contribution</b><span>{project.role}</span></p>}
              {project.tech.length > 0 && <div className="project-tags">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>}
              <div className="project-card__links"><button type="button" className="project-link project-link--detail" onClick={() => setSelectedProject(project)}>Project details <ArrowRight size={14} /></button>{project.repository && <a className="project-link" href={project.repository} target="_blank" rel="noreferrer"><Github size={14} /> Repository <ExternalLink size={11} /></a>}{project.live && <a className="project-link project-link--live" href={project.live} target="_blank" rel="noreferrer"><Globe2 size={14} /> {project.liveLabel ?? "Live Demo"} <ExternalLink size={11} /></a>}</div>
            </div></article>)}</div>
          <p className="projects-note"><span className="note-rule" /> Mohar’s repository is maintained under its actual owner, minermob25-tech. The live demo may take a moment to wake.</p>
          <div className="github-repos"><div className="github-repos__head"><span><Github size={16} /> PUBLIC REPOSITORIES</span><a href="https://github.com/Khushboo-com" target="_blank" rel="noreferrer">Khushboo-com <ArrowUpRight size={13} /></a></div>
            {reposState === "loading" && <p className="github-repos__message">Checking Khushboo’s public GitHub repositories…</p>}
            {reposState === "error" && <p className="github-repos__message">GitHub repositories are temporarily unavailable. The featured projects above remain available.</p>}
            {reposState === "success" && repositories.length === 0 && <p className="github-repos__message">No public repositories were returned by GitHub just now. The featured projects above remain available.</p>}
            {reposState === "success" && repositories.length > 0 && <div className="github-repos__list">{repositories.map((repo) => <a className="github-repo" key={repo.full_name} href={repo.html_url} target="_blank" rel="noreferrer"><span className="github-repo__top"><b>{repo.name}</b><ArrowUpRight size={13} /></span><span className="github-repo__description">{repo.description || "Public repository"}</span><span className="github-repo__language">{repo.language || "Language not specified"}</span></a>)}</div>}
          </div></div></section>

        <section className="achievements section" id="achievements" aria-labelledby="achievements-title"><div className="page-width"><SectionHeading number="04" eyebrow="Learning together" title="Experiences That Shape My Journey" note="Hackathons have been a chance to collaborate, experiment, and grow." headingId="achievements-title" /><div className="timeline">
          <article className="timeline-item timeline-item--featured"><div className="timeline-marker"><span /></div><div className="timeline-date"><span>09 — 10</span><small>OCTOBER 2026</small></div><div className="timeline-content"><div className="timeline-content__top"><span className="event-label">PARTICIPATION</span><span className="event-year">2026</span></div><h3>Future Forge Hackathon</h3><p className="event-institution">Aligarh College of Engineering and Technology, Aligarh</p><div className="event-details"><span><b>Role</b> Team Lead</span><span><b>Recognition</b> Certificate of Participation</span></div></div></article>
          <article className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date"><span>TOP 05</span><small>AMONG TOP 50</small></div><div className="timeline-content"><div className="timeline-content__top"><span className="event-label">NATIONAL FINALIST</span><span className="event-year">2026</span></div><h3>CodeNova India</h3><p className="event-institution">5th rank among the top 50 finalist teams.</p><div className="event-details"><span><b>Team</b> The Spider’s Little Birds</span><span><b>Role</b> Team Member</span></div></div></article>
          <article className="timeline-item"><div className="timeline-marker"><span /></div><div className="timeline-date"><span>TEAM STARCO</span><small>AGENT HACKATHON</small></div><div className="timeline-content"><div className="timeline-content__top"><span className="event-label">CERTIFICATE OF APPRECIATION</span><span className="event-year">2026</span></div><h3>Legacy Portal Injector</h3><p className="event-institution">Agent Hackathon 2026</p><div className="event-details"><span><b>Role</b> Presenter and UI/UX Designer</span><span><b>Team</b> Team Starco</span></div><p className="event-description">Recognized for collaborative efforts, technical creativity, innovation, and dedication.</p></div></article>
        </div></div></section>

        <section className="certificates section section--ruled" id="certificates" aria-labelledby="certificates-title"><div className="page-width"><SectionHeading number="05" eyebrow="The original record" title="Proof of Learning, Participation & Achievement" note="Original certificates belong here, exactly as issued." headingId="certificates-title" /><div className="certificate-grid">
          {certificates.map((certificate, index) => <button className="certificate-card" type="button" key={certificate.title} onClick={() => setSelectedCertificate(certificate)} aria-label={`View ${certificate.title} ${certificate.type}`}><span className="certificate-frame">{certificate.src ? <img src={certificate.src} alt={certificate.alt} loading="lazy" /> : <span className="certificate-placeholder"><span className="certificate-corner certificate-corner--tl" /><span className="certificate-corner certificate-corner--br" /><span className="certificate-placeholder__monogram">KV</span><span className="certificate-placeholder__rule" /><span className="certificate-placeholder__label">Original certificate image<br />not yet provided</span><span className="certificate-placeholder__stamp">{String(index + 1).padStart(2, "0")} / 03</span></span>}</span><span className="certificate-info"><span><b>{certificate.title}</b><small>{certificate.type}</small></span><ArrowUpRight size={17} /></span></button>)}
        </div><p className="certificate-note"><span className="tiny-diamond" /> The original CodeNova certificate is displayed as supplied. Add the other original certificate images when ready.</p></div></section>

        <section className="contact section" id="contact" aria-labelledby="contact-title"><div className="page-width"><SectionHeading number="06" eyebrow="Start a conversation" title="Let’s Connect" note="Have an interesting idea, a collaborative opportunity, or a technology-related discussion? Feel free to connect." headingId="contact-title" /><div className="contact-layout"><div className="contact-intro"><span className="contact-flourish" aria-hidden="true">K<span>V</span></span><p>Good ideas grow when they’re shared.</p><span className="contact-intro__note">Open to learning, collaboration, and thoughtful conversations.</span></div><div className="contact-links"><a className="contact-card" href="mailto:khushboo13289@gmail.com"><span className="contact-card__icon"><Mail size={19} /></span><span className="contact-card__text"><small>EMAIL</small><b>khushboo13289@gmail.com</b></span><ArrowUpRight size={17} className="contact-card__arrow" /></a><a className="contact-card" href="https://github.com/Khushboo-com" target="_blank" rel="noreferrer"><span className="contact-card__icon"><Github size={19} /></span><span className="contact-card__text"><small>GITHUB</small><b>Khushboo-com</b></span><ArrowUpRight size={17} className="contact-card__arrow" /></a><a className="contact-card" href="https://www.linkedin.com/in/khushboo-varshney" target="_blank" rel="noreferrer"><span className="contact-card__icon"><Linkedin size={18} /></span><span className="contact-card__text"><small>LINKEDIN</small><b>khushboo-varshney</b></span><ArrowUpRight size={17} className="contact-card__arrow" /></a></div></div></div></section>
      </main>

      <footer className="site-footer"><div className="page-width"><div className="footer-main"><a className="footer-brand" href="#home"><span className="wordmark__mark">KV</span><span>KHUSHBOO<br />VARSHNEY</span></a><p>Building Thoughtful Digital Experiences<br /><em>Through Code and Creativity.</em></p><div className="footer-socials"><a href="https://github.com/Khushboo-com" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18} /></a><a href="https://www.linkedin.com/in/khushboo-varshney" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18} /></a><a href="mailto:khushboo13289@gmail.com" aria-label="Email"><Mail size={18} /></a></div></div><div className="footer-bottom"><span>© 2026 Khushboo Varshney. All Rights Reserved.</span><nav aria-label="Footer navigation">{navItems.map(([label, id]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav><a href="#home" className="back-top">Back to top <ArrowUpRight size={13} /></a></div></div></footer>

      {(selectedCertificate || selectedProject) && <div className="lightbox" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeModal(); }}><div className={`lightbox__panel${selectedProject ? " lightbox__panel--project" : ""}`} role="dialog" aria-modal="true" aria-labelledby="lightbox-title"><button className="lightbox__close" type="button" aria-label="Close detail viewer" onClick={closeModal}><X size={20} /></button>
        {selectedCertificate && <><p className="eyebrow">CERTIFICATE GALLERY</p><h2 id="lightbox-title">{selectedCertificate.title}</h2><p className="lightbox__type">{selectedCertificate.type}</p>{selectedCertificate.src ? <img className="certificate-full" src={selectedCertificate.src} alt={selectedCertificate.alt} /> : <div className="lightbox__placeholder"><Globe2 size={28} /><p>Original certificate image not yet provided.</p><span>Add the original image to the certificate gallery to display it here.</span></div>}</>}
        {selectedProject && <><p className="eyebrow">PROJECT DETAILS</p><h2 id="lightbox-title">{selectedProject.title}</h2><p className="lightbox__type">{selectedProject.category}</p><p className="project-modal__overview">{selectedProject.description}</p><div className="project-modal__facts">{selectedProject.team && <div><small>TEAM</small><b>{selectedProject.team}</b></div>}{selectedProject.role && <div><small>CONTRIBUTION</small><b>{selectedProject.role}</b></div>}{selectedProject.tech.length > 0 && <div><small>TECHNOLOGIES</small><b>{selectedProject.tech.join(" · ")}</b></div>}</div><ul className="project-modal__details">{selectedProject.details.map((item) => <li key={item}>{item}</li>)}</ul>{selectedProject.slug === "legacy-portal-injector" && <div className="project-modal__certificate"><small>RELATED CERTIFICATE</small><p>Original Certificate of Appreciation image not yet provided.</p></div>}<div className="project-modal__links">{selectedProject.repository && <a className="button button--primary" href={selectedProject.repository} target="_blank" rel="noreferrer"><Github size={15} /> GitHub Repository <ExternalLink size={11} /></a>}{selectedProject.live && <a className="button button--quiet" href={selectedProject.live} target="_blank" rel="noreferrer"><Globe2 size={15} /> Live Project <ExternalLink size={11} /></a>}</div></>}
      </div></div>}
    </div>
  );
}
