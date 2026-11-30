import { useEffect, useState } from "react"
import { ARMSMonogram } from "./components/ARMSMonogram"
import { ChapterNav } from "./components/ChapterNav"
import { HeroScene } from "./components/HeroScene"
import { KoiPond } from "./components/KoiPond"
import { ProjectCard } from "./components/ProjectCard"
import { TechInventory } from "./components/TechInventory"
import {
  certifications,
  chapters,
  experiences,
  focusAreas,
  profile,
  projects,
} from "./data/profile"

function SectionIntro({
  number,
  japanese,
  title,
  description,
  light = false,
}: {
  number: string
  japanese: string
  title: string
  description: string
  light?: boolean
}) {
  return (
    <header className={`section-intro ${light ? "section-intro-light" : ""}`}>
      <div className="section-kicker">
        <span>{number}</span>
        <span>{japanese}</span>
      </div>
      <h2>{title}</h2>
      <p>{description}</p>
    </header>
  )
}

function ProfessionalGlyph({ role, index }: { role: string; index: number }) {
  const logos = [
    { src: "/profile-assets/placexp-logo.webp", alt: "PlaceXP logo" },
    { src: "/profile-assets/android-club-logo.webp", alt: "Android Club VIT Chennai logo" },
    { src: "/profile-assets/adeptview-logo.webp", alt: "AdeptView logo" },
  ]
  const logo = logos[index] ?? logos[0]

  return (
    <img
      className={`experience-logo experience-logo-${index}`}
      src={logo.src}
      alt={logo.alt}
      title={role}
    />
  )
}

export default function App() {
  const [activeId, setActiveId] = useState("log")

  useEffect(() => {
    const sections = chapters
      .map(({ id }) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section))
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: "-20% 0px -60%", threshold: [0.1, 0.3, 0.6] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to portfolio
      </a>
      <ChapterNav activeId={activeId} />

      <main id="main">
        <section className="hero" id="opening" aria-labelledby="hero-title">
          <HeroScene />
          <div className="hero-grid">
            <div className="hero-copy">
              <p className="hero-overline">ARMS presents · 技術の航海</p>
              <h1 id="hero-title">
                <span>Amitesh</span>
                <span>Ram M S</span>
              </h1>
              <div className="hero-arms-lockup">
                <strong>ARMS</strong>
                <span>Amitesh Ram M S · Personal mark 013</span>
              </div>
              <p className="hero-statement">
                Exploring the Grand Line of Technology.
              </p>
              <p className="hero-role">
                Computer Science · Data Science · AI/ML Developer
              </p>
              <p className="hero-description">
                Building intelligent systems through artificial intelligence,
                machine learning, computer vision, and full-stack development.
              </p>
              <div className="hero-actions">
                <a className="button button-gold" href="#log">
                  Explore my journey <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="button button-ghost"
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  View my GitHub <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
            <div className="hero-coordinate">
              <span>ARMS · Print 013</span>
              <strong>13.0827° N</strong>
              <span>Chennai · India</span>
            </div>
          </div>
          <a className="scroll-cue" href="#log">
            <span>Open journal</span>
            <i aria-hidden="true" />
          </a>
        </section>

        <section
          className="captain-log paper-section"
          id="log"
          aria-labelledby="log-title"
        >
          <div className="map-route route-one" aria-hidden="true" />
          <div className="section-shell">
            <SectionIntro
              number="01"
              japanese="人物記録 · Personal journal"
              title="About Me"
              description="A concise editorial profile of the person behind the work."
            />
            <div className="logbook">
              <div className="log-page log-profile">
                <p className="ink-note">Profile 013 · Chennai</p>
                <h3 id="log-title">{profile.name}</h3>
                <p className="log-lead">
                  Data Science student with hands-on experience in Artificial
                  Intelligence, Machine Learning, and full-stack development.
                </p>
                <p>
                  Interested in building scalable AI-driven solutions and
                  applying data-driven approaches to real-world problems.
                </p>
                <div className="education-stamp">
                  <span>Education record</span>
                  <strong>{profile.education}</strong>
                  <p>{profile.degree}</p>
                  <dl>
                    <div>
                      <dt>Expected graduation</dt>
                      <dd>{profile.graduation}</dd>
                    </div>
                    <div>
                      <dt>CGPA</dt>
                      <dd>{profile.cgpa}</dd>
                    </div>
                  </dl>
                </div>
              </div>
              <div className="log-spine" aria-hidden="true" />
              <div className="log-page focus-page">
                <p className="ink-note">Three technical directions</p>
                {focusAreas.map((area, index) => (
                  <article key={area.title}>
                    <span>{area.code}</span>
                    <div>
                      <small>Focus 0{index + 1}</small>
                      <h3>{area.title}</h3>
                      <p>{area.description}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="crew-section ocean-section"
          id="crew"
          aria-labelledby="crew-title"
        >
          <div className="section-shell">
            <SectionIntro
              number="02"
              japanese="職歴 · Professional chronology"
              title="Experience"
              description="Verified roles that shaped how I collaborate, communicate, and build."
              light
            />
            <div className="experience-board" id="crew-title">
              {experiences.map((experience, index) => (
                <article key={experience.role} className="experience-panel">
                  <div className="experience-portrait">
                    <ProfessionalGlyph
                      role={experience.archetype}
                      index={index}
                    />
                    <span>{experience.archetype}</span>
                  </div>
                  <div>
                    <p className="chapter-label">
                      Chapter {experience.chapter}
                    </p>
                    <h3>{experience.role}</h3>
                    <p className="experience-org">{experience.organization}</p>
                    <p className="experience-period">{experience.period}</p>
                    <p>{experience.summary}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="arsenal-section"
          id="arsenal"
          aria-labelledby="arsenal-title"
        >
          <div className="section-shell">
            <SectionIntro
              number="03"
              japanese="技術資料 · Technical manual"
              title="Technical Arsenal"
              description="A structured engineering inventory of the languages, systems, and tools I use."
            />
            <div id="arsenal-title">
              <TechInventory />
            </div>
          </div>
        </section>

        <section
          className="adventure-section"
          id="adventures"
          aria-labelledby="adventures-title"
        >
          <div className="chart-grid" aria-hidden="true" />
          <div className="section-shell">
            <SectionIntro
              number="04"
              japanese="制作記録 · Engineering case studies"
              title="Selected Projects"
              description="Three verified projects beyond the work already documented in my professional résumé."
              light
            />
            <div className="voyage-list" id="adventures-title">
              {projects.map((project, index) => (
                <ProjectCard
                  project={project}
                  index={index}
                  key={project.name}
                />
              ))}
            </div>
            <div className="more-projects">
              <a href={profile.repositories} target="_blank" rel="noreferrer">
                View more projects on GitHub <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section
          className="achievement-section paper-section"
          id="achievements"
          aria-labelledby="achievement-title"
        >
          <div className="section-shell">
            <SectionIntro
              number="05"
              japanese="認定 · Verified learning"
              title="Certifications"
              description="Selected certifications and skill badges from the professional résumé."
            />
            <div className="seal-collection" id="achievement-title">
              {certifications.map((certification) => (
                <article key={certification.title}>
                  <div className="achievement-seal">
                    <span>{certification.number}</span>
                  </div>
                  <p>{certification.issuer}</p>
                  <h3>{certification.title}</h3>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section
          className="companion-section"
          id="companions"
          aria-labelledby="companions-title"
        >
          <div className="section-shell">
            <SectionIntro
              number="06"
              japanese="静寂 · A quiet interlude"
              title="Koi Pond"
              description="A restrained artistic pause between the portfolio and its public engineering record."
              light
            />
            <div id="companions-title">
              <KoiPond />
            </div>
          </div>
        </section>

        <section
          className="record-section"
          id="record"
          aria-labelledby="record-title"
        >
          <div className="section-shell">
            <SectionIntro
              number="07"
              japanese="公開記録 · Live GitHub signal"
              title="GitHub Activity"
              description="Public activity cards rendered by established GitHub profile services—never fabricated locally."
            />
            <div className="record-board" id="record-title">
              <img
                src="https://github-profile-summary-cards.vercel.app/api/cards/stats?username=amitesh013&theme=github_dark"
                alt="Amitesh’s public GitHub statistics"
              />
              <img
                src="https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=amitesh013&theme=github_dark"
                alt="Amitesh’s public repositories by programming language"
              />
              <img
                className="record-wide"
                src="https://streak-stats.demolab.com?user=amitesh013&hide_border=true&background=071D33&ring=F5C542&fire=A51F2B&currStreakLabel=F5C542&sideLabels=F4F0E7&dates=8DB5C8&currStreakNum=F4F0E7&sideNums=F4F0E7"
                alt="Amitesh’s public GitHub contribution streak"
              />
              <img
                className="record-wide"
                src="https://ghchart.rshah.org/62C6D9/amitesh013"
                alt="Amitesh’s public GitHub contribution chart"
              />
            </div>
          </div>
        </section>

        <section
          className="final-section"
          id="destination"
          aria-labelledby="final-title"
        >
          <div className="contact-mark" aria-hidden="true">
            <div className="final-sky" />
            <ARMSMonogram className="final-emblem" />
          </div>
          <div className="final-copy">
            <p className="hero-overline">Contact · ご連絡</p>
            <h2 id="final-title">Let&apos;s Connect.</h2>
            <span className="katana-accent" aria-hidden="true">
              <i />
            </span>
            <p>
              Have an interesting idea, a project to discuss, or an opportunity
              to collaborate? Let&apos;s get in touch.
            </p>
            <div className="contact-actions">
              <a
                className="button button-gold"
                href={`mailto:${profile.email}`}
              >
                Email me <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-dark"
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
              <a
                className="button button-ghost"
                href={profile.github}
                target="_blank"
                rel="noreferrer"
              >
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="contact-details">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                linkedin.com/in/amitesh-ram-m-s-170758331
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer">
                github.com/amitesh013
              </a>
            </div>
          </div>
          <img
            className="contact-wave-art"
            src="/art/hokusai-great-wave.webp"
            alt=""
            aria-hidden="true"
          />
          <p className="copyright">
            <strong>AMITESH RAM M S · ARMS</strong>
            <span>Designed with curiosity. Built with code.</span>
          </p>
        </section>
      </main>
    </>
  )
}
