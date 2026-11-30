export type Project = {
  name: string
  chapter: string
  category: string
  description: string
  detail: string
  stack: string[]
  repository: string
  live?: string
  motif: "water" | "eco" | "signal"
}

export const profile = {
  name: "Amitesh Ram M S",
  github: "https://github.com/amitesh013",
  repositories: "https://github.com/amitesh013?tab=repositories",
  linkedin: "https://www.linkedin.com/in/amitesh-ram-m-s-170758331",
  email: "amiteshram.m@gmail.com",
  education: "Vellore Institute of Technology, Chennai",
  degree: "B.Tech Computer Science and Engineering (Data Science)",
  graduation: "2028",
  cgpa: "7.94 / 10",
}

export const chapters = [
  { id: "log", number: "01", label: "About" },
  { id: "crew", number: "02", label: "Experience" },
  { id: "arsenal", number: "03", label: "Skills" },
  { id: "adventures", number: "04", label: "Projects" },
  { id: "destination", number: "05", label: "Contact" },
]

export const focusAreas = [
  {
    code: "知",
    title: "Machine Intelligence",
    description:
      "Machine learning, deep learning, and AI systems built around real data.",
  },
  {
    code: "視",
    title: "Computer Vision",
    description: "Image processing, object detection, and visual intelligence.",
  },
  {
    code: "創",
    title: "Generative AI",
    description:
      "LLMs, retrieval-augmented generation, and intelligent applications.",
  },
]

export const experiences = [
  {
    chapter: "I",
    role: "Deputy Technical Lead",
    organization: "PlaceXP · VIT Chennai",
    period: "August 2026 — Present",
    summary:
      "Supporting technical development, cross-functional collaboration, implementation planning, and project execution across website and software initiatives.",
    archetype: "Engineering",
  },
  {
    chapter: "II",
    role: "Publicity Member",
    organization: "Android Club · VIT Chennai",
    period: "July 2026 — Present",
    summary:
      "Driving publicity initiatives, social media outreach, event promotion, and community engagement.",
    archetype: "Communication",
  },
  {
    chapter: "III",
    role: "Summer Intern",
    organization: "AdeptView · Chennai",
    period: "May 2026 — June 2026",
    summary:
      "Worked on Generative AI tasks and gained practical exposure to AI application workflows and deployment practices.",
    archetype: "Research",
  },
]

export const techGroups = [
  {
    label: "Programming languages",
    code: "01",
    mark: "Core syntax",
    items: ["Python", "Java", "C++", "JavaScript", "R", "SQL"],
  },
  {
    label: "AI & machine learning",
    code: "02",
    mark: "Model systems",
    items: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenCV",
      "YOLO",
      "XGBoost",
    ],
  },
  {
    label: "Generative AI",
    code: "03",
    mark: "Intelligent applications",
    items: ["LLMs", "RAG", "Prompt Engineering", "Generative AI"],
  },
  {
    label: "Web development",
    code: "04",
    mark: "Interface systems",
    items: ["HTML", "CSS", "React", "Node.js", "Express.js"],
  },
  {
    label: "Tools",
    code: "05",
    mark: "Development workflow",
    items: ["Git", "GitHub", "VS Code", "Google Colab", "Jupyter Notebook"],
  },
  {
    label: "Databases",
    code: "06",
    mark: "Data systems",
    items: ["MySQL", "Oracle SQL"],
  },
]

export const projects: Project[] = [
  {
    name: "AquaSat",
    chapter: "Case study 01 · Remote sensing",
    category: "Earth observation · Forecasting",
    description:
      "A reservoir research dashboard for Chennai that combines satellite observations, calibrated storage estimates, and forecasting.",
    detail:
      "The repository documents a React and FastAPI application backed by Neon PostgreSQL, with Sentinel-2 water-index research and XGBoost forecasting workflows.",
    stack: [
      "Python",
      "React",
      "FastAPI",
      "PostgreSQL",
      "Sentinel-2",
      "XGBoost",
    ],
    repository: "https://github.com/amitesh013/Aquasat",
    live: "https://aquasat.vercel.app",
    motif: "water",
  },
  {
    name: "EcoAudit",
    chapter: "Case study 02 · Civic technology",
    category: "Civic technology · Full stack",
    description:
      "A community waste logger where entries are tied to automatically captured GPS coordinates.",
    detail:
      "Its React interface includes persistent Supabase records, aggregate totals, editable logs, Leaflet map pins, and seven-day activity analytics.",
    stack: ["React", "Supabase", "PostgreSQL", "Leaflet", "Recharts"],
    repository: "https://github.com/amitesh013/ecoaudit",
    live: "https://ecoaudit-gilt.vercel.app",
    motif: "eco",
  },
  {
    name: "Insider Threat Detection",
    chapter: "Case study 03 · Security analytics",
    category: "Security analytics · Machine learning",
    description:
      "A monitoring system for surfacing anomalous user activity from operational logs.",
    detail:
      "The project processes Excel log data with an Isolation Forest, stores results in MongoDB, serves REST endpoints through Express, and visualizes logs and alerts in React.",
    stack: ["Python", "Scikit-learn", "React", "Express", "MongoDB"],
    repository: "https://github.com/amitesh013/Inside-Threat-Alert-System",
    motif: "signal",
  },
]

export const certifications = [
  {
    number: "A",
    title: "Artificial Intelligence Certification",
    issuer: "SmartBridge · Google for Developers collaboration",
  },
  {
    number: "B",
    title: "Prompt Engineering & Generative AI",
    issuer: "Learning certifications",
  },
  {
    number: "C",
    title: "Gemini Multimodality & Multimodal RAG",
    issuer: "Skill Badge",
  },
  {
    number: "D",
    title: "Develop GenAI Apps with Gemini & Streamlit",
    issuer: "Skill Badge",
  },
]
