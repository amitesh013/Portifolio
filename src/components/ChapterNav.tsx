import { chapters } from "../data/profile"
import { ARMSMonogram } from "./ARMSMonogram"

type ChapterNavProps = {
  activeId: string
}

export function ChapterNav({ activeId }: ChapterNavProps) {
  return (
    <nav className="chapter-nav" aria-label="Primary navigation">
      <a
        className="nav-brand"
        href="#opening"
        aria-label="Return to the portfolio opening"
      >
        <ARMSMonogram className="brand-monogram" compact />
        <span>
          AMITESH RAM M S<small>ARMS · Digital portfolio</small>
        </span>
      </a>
      <div className="chapter-links">
        {chapters.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={activeId === chapter.id ? "is-active" : undefined}
            aria-current={activeId === chapter.id ? "location" : undefined}
          >
            <span>{chapter.number}</span>
            {chapter.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
