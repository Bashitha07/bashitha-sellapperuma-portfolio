import { useEffect, useMemo, useState } from "react";
import {
  categories,
  certifications,
  education,
  facts,
  languages,
  memberships,
  navItems,
  profile,
  projects,
  references,
  skills,
} from "./data";
import type { Category } from "./data";

const ALL = "All projects";

function useReveal() {
  useEffect(() => {
    const elements = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}

function useActiveSection() {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0, 0.2, 0.5, 0.8] }
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);
  return active;
}

function useProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, window.scrollY / max) : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return progress;
}

function ArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M7 17 17 7M9 7h8v8"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function SectionHead({
  index,
  kicker,
  title,
  blurb,
}: {
  index: string;
  kicker: string;
  title: string;
  blurb?: string;
}) {
  return (
    <div className="section__head reveal">
      <div className="section__meta">
        <span className="mono section__index">{index}</span>
        <span className="section__rule" />
        <span className="mono section__kicker">{kicker}</span>
      </div>
      <h2 className="section__title">{title}</h2>
      {blurb ? <p className="section__blurb">{blurb}</p> : null}
    </div>
  );
}

function Nav({ active }: { active: string }) {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${solid ? " nav--solid" : ""}`}>
      <div className="nav__inner">
        <a className="brand" href="#top" aria-label="Bashitha Sellapperuma, back to top">
          <span className="brand__mark">BS</span>
          <span className="brand__text">
            Bashitha<span className="brand__dim"> Sellapperuma</span>
          </span>
        </a>
        <nav className="nav__links" aria-label="Section navigation">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? "is-active" : undefined}
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a className="nav__cta" href={`mailto:${profile.email}`}>
          Hire me
          <ArrowIcon />
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="hero__glow" aria-hidden="true" />
      <div className="shell hero__grid">
        <div className="hero__copy">
          <p className="eyebrow reveal">
            <span className="dot" />
            {profile.degree} · SLIIT
          </p>
          <h1 className="reveal" data-delay="1">
            {profile.firstName}
            <br />
            <span className="hero__surname">{profile.lastName}</span>
          </h1>
          <p className="hero__lede reveal" data-delay="2">
            I build systems from the logic gate up: embedded firmware, digital hardware and the
            control loops that keep them honest.
          </p>
          <div className="hero__actions reveal" data-delay="3">
            <a className="btn btn--primary" href="#projects">
              View projects
              <ArrowIcon />
            </a>
            <a className="btn btn--ghost" href="#contact">
              Get in touch
            </a>
          </div>
          <dl className="hero__stats reveal" data-delay="4">
            <div>
              <dt>Projects</dt>
              <dd>{String(projects.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>Certifications</dt>
              <dd>{String(certifications.length).padStart(2, "0")}</dd>
            </div>
            <div>
              <dt>IEEE member</dt>
              <dd>Since 2026</dd>
            </div>
          </dl>
        </div>

        <div className="hero__figure reveal" data-delay="2">
          <div className="portrait">
            <div className="portrait__frame" aria-hidden="true">
              <span className="tick tick--tl" />
              <span className="tick tick--tr" />
              <span className="tick tick--bl" />
              <span className="tick tick--br" />
            </div>
            <img
              src="/portrait.webp"
              alt="Portrait of Bashitha Sellapperuma"
              width={1145}
              height={1374}
              className="portrait__img"
            />
          </div>
          <div className="hero__badge">
            <span className="badge__pulse" aria-hidden="true" />
            <div>
              <p className="badge__title">Open to internships</p>
              <p className="badge__sub">Embedded · Hardware · Firmware</p>
            </div>
          </div>
        </div>
      </div>
      <a className="scroll-hint" href="#about" aria-label="Scroll to about">
        <span className="mono">scroll</span>
        <span className="scroll-hint__line" aria-hidden="true" />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section" id="about">
      <div className="shell">
        <SectionHead index="01" kicker="About" title="Engineering across the hardware and software seam." />
        <div className="about">
          <div className="about__body reveal">
            {profile.about.map((paragraph) => (
              <p key={paragraph.slice(0, 24)}>{paragraph}</p>
            ))}
            <p className="about__meta">
              <span>{profile.institution}</span>
            </p>
          </div>
          <aside className="facts reveal" data-delay="2">
            <p className="mono facts__label">At a glance</p>
            <dl>
              {facts.map((fact) => (
                <div className="facts__row" key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
            <a className="facts__link" href={profile.github} target="_blank" rel="noreferrer">
              github.com/Bashitha07
              <ArrowIcon />
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section" id="skills">
      <div className="shell">
        <SectionHead
          index="02"
          kicker="Capabilities"
          title="Tools I reach for."
          blurb="Bare-metal C and assembly down at the register level, EDA and simulation through the design cycle, and the application and data layers around it."
        />
        <div className="skills">
          {skills.map((group, index) => (
            <article
              className="skill-card reveal"
              key={group.title}
              data-delay={String((index % 3) + 1)}
            >
              <div className="skill-card__head">
                <h3>{group.title}</h3>
                <span className="mono skill-card__count">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <p className="skill-card__note">{group.note}</p>
              <ul className="chips">
                {group.items.map((item) => (
                  <li className="chip" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState<Category | "all">("all");
  const visible = useMemo(
    () => (filter === "all" ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  );

  return (
    <section className="section" id="projects">
      <div className="shell">
        <div className="projects__top">
          <SectionHead
            index="03"
            kicker="Selected work"
            title="Fourteen systems, built and measured."
            blurb="Coursework and self-directed builds from SLIIT, each taken through design, simulation and a working implementation."
          />
          <div className="filters reveal" role="tablist" aria-label="Filter projects">
            <button
              type="button"
              role="tab"
              aria-selected={filter === "all"}
              className={`filter${filter === "all" ? " is-active" : ""}`}
              onClick={() => setFilter("all")}
            >
              {ALL}
              <span className="mono">{String(projects.length).padStart(2, "0")}</span>
            </button>
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={filter === category}
                className={`filter${filter === category ? " is-active" : ""}`}
                onClick={() => setFilter(category)}
              >
                {category}
                <span className="mono">
                  {String(projects.filter((p) => p.category === category).length).padStart(2, "0")}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="project-grid" key={filter}>
          {visible.map((project) => (
            <article className="project" key={project.title}>
              <div className="project__top">
                <span className="mono project__course">{project.course}</span>
                <a
                  className="project__link"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open ${project.title} on GitHub`}
                >
                  <ArrowIcon />
                </a>
              </div>
              <h3 className="project__title">{project.title}</h3>
              <p className="project__desc">{project.desc}</p>
              <ul className="chips chips--tight">
                {project.tags.map((tag) => (
                  <li className="chip" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="projects__note mono">
          Repositories, schematics and source for every build are on{" "}
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section" id="education">
      <div className="shell">
        <SectionHead index="04" kicker="Education" title="Academic record." />
        <div className="education">
          <ol className="timeline">
            {education.map((item, index) => (
              <li className="timeline__item reveal" key={item.title} data-delay={String(index + 1)}>
                <span className="timeline__dot" aria-hidden="true" />
                <p className="mono timeline__period">{item.period}</p>
                <h3 className="timeline__title">{item.title}</h3>
                <p className="timeline__place">{item.place}</p>
                <p className="timeline__note">{item.note}</p>
              </li>
            ))}
          </ol>

          <div className="education__side">
            <article className="panel reveal" data-delay="2">
              <p className="mono panel__label">Certifications</p>
              <ul className="panel__list">
                {certifications.map((cert) => (
                  <li key={cert.title}>
                    <a href={cert.href} target="_blank" rel="noreferrer">
                      <span>
                        <strong>{cert.title}</strong>
                        <em>{cert.issuer}</em>
                        <small className="cert__id">ID {cert.id}</small>
                      </span>
                      <ArrowIcon />
                    </a>
                  </li>
                ))}
              </ul>
            </article>

            <article className="panel reveal" data-delay="3">
              <p className="mono panel__label">Memberships</p>
              <ul className="panel__list panel__list--plain">
                {memberships.map((member) => (
                  <li key={member.title}>
                    <span>
                      <strong>{member.title}</strong>
                      {member.detail && <em>{member.detail}</em>}
                    </span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="panel reveal" data-delay="4">
              <p className="mono panel__label">Languages</p>
              <ul className="langs">
                {languages.map((language) => (
                  <li key={language.name}>
                    <strong>{language.name}</strong>
                    <span>{language.level}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}

function References() {
  return (
    <section className="section section--tight" id="references">
      <div className="shell">
        <SectionHead index="05" kicker="References" title="People who can vouch for the work." />
        <div className="refs">
          {references.map((reference, index) => (
            <article className="ref reveal" key={reference.name} data-delay={String(index + 1)}>
              <p className="ref__name">{reference.name}</p>
              <p className="ref__role">{reference.role}</p>
              <p className="ref__org">{reference.org}</p>
              <dl className="ref__details">
                {reference.details.map((detail) => (
                  <div className="ref__detail" key={detail.label}>
                    <dt className="mono">{detail.label}</dt>
                    <dd>
                      {detail.href ? <a href={detail.href}>{detail.value}</a> : detail.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section section--contact" id="contact">
      <div className="shell">
        <div className="contact reveal">
          <p className="mono contact__kicker">06 · Contact</p>
          <h2 className="contact__title">
            Let&apos;s put something
            <br />
            <span className="contact__accent">on a board.</span>
          </h2>
          <p className="contact__blurb">
            Available for embedded, firmware and hardware engineering internships, and for
            collaborative builds that need someone comfortable below the abstraction layer.
          </p>
          <a className="contact__mail" href={`mailto:${profile.email}`}>
            {profile.email.split("@")[0]}@<wbr />
            {profile.email.split("@")[1]}
          </a>
          <div className="contact__grid">
            <a className="contact__item" href={`tel:${profile.phoneHref}`}>
              <span className="mono">Phone</span>
              {profile.phone}
            </a>
            <a className="contact__item" href={profile.linkedin} target="_blank" rel="noreferrer">
              <span className="mono">LinkedIn</span>
              /in/bashitha-sellapperuma
            </a>
            <a className="contact__item" href={profile.github} target="_blank" rel="noreferrer">
              <span className="mono">GitHub</span>
              /Bashitha07
            </a>
            <div className="contact__item">
              <span className="mono">Location</span>
              Piliyandala, Colombo
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  useReveal();
  const active = useActiveSection();
  const progress = useProgress();

  return (
    <>
      <div className="page-grid" aria-hidden="true" />
      <div className="progress" aria-hidden="true">
        <span style={{ transform: `scaleX(${progress})` }} />
      </div>
      <Nav active={active} />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Education />
        <References />
        <Contact />
      </main>
      <footer className="footer">
        <div className="shell footer__inner">
          <span className="mono">© {new Date().getFullYear()} Bashitha Sellapperuma</span>
          <span className="mono footer__mid">Designed &amp; built from scratch</span>
          <a className="mono" href="#top">
            Back to top
          </a>
        </div>
      </footer>
    </>
  );
}
