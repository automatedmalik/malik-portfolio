import Image from "next/image";
import ProjectMediaModal from "./ProjectMediaModal";

const GithubIcon = () => (
  <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
    <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
  </svg>
);

const ExternalIcon = () => (
  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M2.5 9.5L9.5 2.5M9.5 2.5H5M9.5 2.5V7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

type ProjectMedia =
  | { kind: "diagram" }
  | { kind: "video"; src: string; poster: string; alt: string }
  | { kind: "image"; src: string; width: number; height: number; alt: string };

const projects: {
  id: number;
  name: string;
  tagline: string;
  badge: string;
  description: string;
  tech: string[];
  links: { label: string; href: string; primary: boolean }[];
  media: ProjectMedia;
  mediaCaption?: string;
}[] = [
  {
    id: 1,
    name: "Lectra",
    tagline: "AI Study Environment",
    badge: "Hackathon Build · May 2026",
    description:
      "A 6-agent AI pipeline that transforms any YouTube lecture into a complete personalized study environment. Paste a URL and get a timestamped outline, multi-depth summaries, Explain + Recall flashcards, semantic search over the transcript, and on-demand translation into 8 languages, all grounded to specific video moments via a citation architecture that ensures zero hallucination. Built in days for the Cloudforce 'No Resume Required' hackathon.",
    tech: [
      "Claude Sonnet",
      "Claude Haiku",
      "Next.js 15",
      "TypeScript",
      "Vercel",
      "Semantic Search",
      "SSE Streaming",
      "Multi-Agent Orchestration",
    ],
    links: [
      { label: "Live Demo", href: "https://lectra-mu.vercel.app/", primary: true },
      { label: "GitHub", href: "https://github.com/automatedmalik", primary: false },
    ],
    media: { kind: "diagram" },
    mediaCaption: "Six-agent orchestration · citation-grounded",
  },
  {
    id: 2,
    name: "Squirrel",
    tagline: "Desktop SaaS Platform for Music Producers",
    badge: "Desktop SaaS · joinsquirrel.com",
    description:
      "Squirrel is a desktop SaaS built around the entire music production pipeline, not just a beat organizer. It watches export folders in real time and prompts producers to organize beats instantly. The library tracks BPM, key, genre, and tags across beats, loops, and drum kits, with audio playback and a project/folder system.\n\nI architected Squirrel in layers so the product can grow without rebuilding the core. The foundation is the local desktop app. On top of that sits a monetization layer with Supabase Auth, Stripe-powered Pro subscriptions at $10/month, and cloud sync. Above that, the Creator Network adds a real-time social layer: friends, group file-sharing chats, and 24-hour live collaboration sessions. The outer layer extends Squirrel into a DAW plugin (VST3/AU via JUCE), artist and engineer tiers, YouTube and BeatStars distribution, and a marketplace designed to undercut BeatStars' fees. Built for producers aged 16 to 35 making trap, drill, and hip-hop.",
    tech: [
      "Electron",
      "React",
      "TypeScript",
      "Supabase",
      "Stripe",
      "SQLite",
      "Supabase Realtime",
      "Vercel",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/automatedmalik", primary: false },
    ],
    media: {
      kind: "video",
      src: "/squirrel-demo.mp4",
      poster: "/squirrel-home.png",
      alt: "Squirrel desktop app demo",
    },
    mediaCaption: "Live screen capture · Squirrel desktop app",
  },
  {
    id: 3,
    name: "NCAA Matchup Analyzer",
    tagline: "AI Sports Analytics System",
    badge: "Data & Analytics",
    description:
      "An AI-powered sports analytics workflow that ingests raw team statistics and produces ranked, structured matchup analysis reports. Each report presents head-to-head breakdowns with visual ranking indicators across key performance categories, output as clean HTML for fast pre-game analysis and easy readability.",
    tech: ["Claude AI", "Data Analysis", "HTML Report Generation", "Sports Analytics"],
    links: [],
    media: {
      kind: "image",
      src: "/ncaa-matchup.png",
      width: 1600,
      height: 1000,
      alt: "NCAA Matchup Analyzer ranked report",
    },
    mediaCaption: "Generated matchup report · HTML output",
  },
];

export default function Home() {
  return (
    <>
      {/* ── Nav ──────────────────────────────────────────────────── */}
      <header className="site-nav">
        <div className="site-nav-inner">
          <a href="#home" className="nav-logo">MM</a>
          <nav aria-label="Primary">
            <ul className="nav-links">
              <li><a href="#about">About</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </nav>
        </div>
      </header>

      <main>
        {/* ── Hero ─────────────────────────────────────────────────── */}
        <section id="home" className="hero-section">
          <div className="hero-glow" aria-hidden="true" />
          <div className="hero-fade-bottom" aria-hidden="true" />

          <div className="hero-inner">
            <p className="hero-eyebrow animate-fade-up delay-100">
              AI Engineer &amp; Developer
            </p>

            <h1 className="hero-name animate-fade-up delay-200">
              Malik<br />Maith
            </h1>

            <p className="hero-description animate-fade-up delay-300">
              I build AI-powered applications and multi-agent systems using
              Claude Code.
            </p>

            <div className="hero-ctas animate-fade-up delay-400">
              <a href="#projects" className="btn-primary">
                View My Work
              </a>
              <a
                href="https://github.com/automatedmalik"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                <GithubIcon />
                GitHub
              </a>
            </div>
          </div>

          <div className="hero-scroll animate-fade-up delay-600" aria-hidden="true">
            <span className="hero-scroll-label">scroll</span>
            <div className="hero-scroll-bar" />
          </div>
        </section>

        {/* ── About ────────────────────────────────────────────────── */}
        <section id="about" className="about-section">
          <div className="section-inner">
            <div className="section-divider" />

            <div className="about-grid">
              <div className="about-left">
                <div className="section-label">
                  <span className="section-label-line" />
                  <span className="section-label-num">01</span>
                </div>
                <h2 className="section-heading">
                  About<br />Me
                </h2>

                <div className="about-headshot">
                  <Image
                    src="/headshot.jpg"
                    alt="Portrait of Malik Maith"
                    width={520}
                    height={780}
                    priority
                  />
                </div>
              </div>

              <div className="about-body">
                <p>
                  I&rsquo;m an AI Engineer who builds real, production-grade
                  applications using Claude Code and modern AI tooling. My work
                  spans multi-agent pipelines, desktop SaaS platforms, web
                  applications, and data analysis systems, all built end-to-end
                  without a traditional engineering background.
                </p>
                <p>
                  I specialize in turning complex problems into working software:
                  designing the architecture, directing the AI, debugging the
                  edge cases, and shipping the product. Every project in this
                  portfolio was conceived, directed, and shipped by me.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Projects ─────────────────────────────────────────────── */}
        <section id="projects" className="projects-section">
          <div className="section-inner">
            <div className="section-divider" />

            <div style={{ marginBottom: "52px" }}>
              <div className="section-label">
                <span className="section-label-line" />
                <span className="section-label-num">02</span>
              </div>
              <h2 className="section-heading">Projects</h2>
            </div>

            <div className="projects-stack">
              {projects.map((project) => (
                <article key={project.id} className="project-card">
                  <div className="project-header">
                    <div>
                      <p className="project-badge">{project.badge}</p>
                      <h3 className="project-name">{project.name}</h3>
                      <p className="project-tagline">{project.tagline}</p>
                    </div>

                    {project.links.length > 0 && (
                      <div className="project-links">
                        {project.links.map((link) => (
                          <a
                            key={link.label}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={
                              link.primary
                                ? "btn-primary btn-sm"
                                : "btn-secondary btn-sm"
                            }
                          >
                            {link.primary ? (
                              <>
                                <ExternalIcon />
                                {link.label}
                              </>
                            ) : (
                              <>
                                <GithubIcon />
                                {link.label}
                              </>
                            )}
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="project-content">
                    <div className="project-text">
                      <div className="project-description">
                        {project.description.split("\n\n").map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>

                      <div className="tech-pills">
                        {project.tech.map((t) => (
                          <span key={t} className="tech-pill">{t}</span>
                        ))}
                      </div>
                    </div>

                    <ProjectMediaModal
                      media={project.media}
                      caption={project.mediaCaption}
                      name={project.name}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ── Contact ──────────────────────────────────────────────── */}
        <section id="contact" className="contact-section">
          <div className="section-inner">
            <div className="section-divider" />

            <div className="contact-inner">
              <div className="section-label">
                <span className="section-label-line" />
                <span className="section-label-num">03</span>
                <span className="section-label-line" />
              </div>
              <h2 className="section-heading" style={{ marginBottom: "16px" }}>
                Let&rsquo;s Build<br />Something
              </h2>
              <p className="contact-subtext">
                Open to AI Engineer roles and freelance projects.
              </p>
              <p className="contact-email">maithmalik@gmail.com</p>
              <div className="contact-actions">
                <a
                  href="https://github.com/automatedmalik"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                >
                  <GithubIcon />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ── Footer ───────────────────────────────────────────────── */}
      <footer className="site-footer">
        <div className="site-footer-inner">
          <a href="#home" className="footer-logo">MM</a>
          <p className="footer-copy">© 2026 Malik Maith</p>
        </div>
      </footer>
    </>
  );
}
