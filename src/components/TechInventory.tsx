import { techGroups } from "../data/profile"

const iconPaths: Record<string, string> = {
  Python: "python/python-original.svg",
  Java: "java/java-original.svg",
  "C++": "cplusplus/cplusplus-original.svg",
  JavaScript: "javascript/javascript-original.svg",
  R: "r/r-original.svg",
  TensorFlow: "tensorflow/tensorflow-original.svg",
  PyTorch: "pytorch/pytorch-original.svg",
  "Scikit-learn": "scikitlearn/scikitlearn-original.svg",
  OpenCV: "opencv/opencv-original.svg",
  HTML: "html5/html5-original.svg",
  CSS: "css3/css3-original.svg",
  React: "react/react-original.svg",
  "Node.js": "nodejs/nodejs-original.svg",
  "Express.js": "express/express-original.svg",
  Git: "git/git-original.svg",
  GitHub: "github/github-original.svg",
  "VS Code": "vscode/vscode-original.svg",
  "Google Colab": "googlecolab/googlecolab-original.svg",
  "Jupyter Notebook": "jupyter/jupyter-original.svg",
  MySQL: "mysql/mysql-original.svg",
  "Oracle SQL": "oracle/oracle-original.svg",
}

function TechMark({ name }: { name: string }) {
  const iconPath = iconPaths[name]
  if (!iconPath) {
    return (
      <span className="tech-fallback" aria-hidden="true">
        {name
          .split(/\s|\+/)
          .filter(Boolean)
          .map((word) => word[0])
          .join("")
          .slice(0, 3)}
      </span>
    )
  }

  return (
    <img
      src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${iconPath}`}
      alt=""
      width="22"
      height="22"
      loading="lazy"
    />
  )
}

export function TechInventory() {
  return (
    <div className="inventory-hold">
      {techGroups.map((group) => (
        <article className="inventory-row" key={group.label}>
          <div className="inventory-number">{group.code}</div>
          <div className="inventory-heading">
            <span>{group.mark}</span>
            <h3>{group.label}</h3>
          </div>
          <ul>
            {group.items.map((item) => (
              <li key={item}>
                <TechMark name={item} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  )
}
