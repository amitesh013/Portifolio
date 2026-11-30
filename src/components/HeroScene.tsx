import { ARMSMonogram } from "./ARMSMonogram"

export function HeroScene() {
  return (
    <div className="hero-scene" aria-hidden="true">
      <img
        className="hero-wave-art"
        src="/art/hero-wave-animated.gif"
        alt=""
      />
      <div className="hero-art-wash" />
      <div className="print-grain" />
      <ARMSMonogram className="hero-emblem" compact />
    </div>
  )
}
