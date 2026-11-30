import type { Project } from "../data/profile"

const projectArtwork: Record<Project["motif"], { src: string; alt: string }> = {
  water: {
    src: "/art/aquasat-ukiyoe.webp",
    alt: "Japanese-inspired panoramic landscape with a white dragon above mountain lakes and rain-lined clouds",
  },
  eco: {
    src: "/art/ecoaudit-ukiyoe.webp",
    alt: "Traditional Japanese village landscape with farmers, cultivated fields, a winding river, and forested hills",
  },
  signal: {
    src: "/art/insider-threat-ukiyoe.webp",
    alt: "Historical Japanese moonlit security scene with a watchman confronting a shadow beyond a screen",
  },
}

function ProjectVisual({ motif }: Pick<Project, "motif">) {
  const artwork = projectArtwork[motif]
  return (
    <div className="project-art-frame">
      <img src={artwork.src} alt={artwork.alt} loading="lazy" />
      <span aria-hidden="true" />
    </div>
  )
}

export function ProjectCard({
  project,
  index,
}: {
  project: Project
  index: number
}) {
  return (
    <article className={`voyage-card voyage-${project.motif}`}>
      <div className="voyage-visual">
        <span className="voyage-index">0{index + 1}</span>
        <ProjectVisual motif={project.motif} />
      </div>
      <div className="voyage-copy">
        <p className="project-chapter">{project.chapter}</p>
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <p className="project-detail">{project.detail}</p>
        <ul
          className="project-stack"
          aria-label={`${project.name} technologies`}
        >
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="project-actions">
          <a href={project.repository} target="_blank" rel="noreferrer">
            Open repository <span aria-hidden="true">↗</span>
          </a>
          {project.live && (
            <a
              className="text-link"
              href={project.live}
              target="_blank"
              rel="noreferrer"
            >
              Visit live demo
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
