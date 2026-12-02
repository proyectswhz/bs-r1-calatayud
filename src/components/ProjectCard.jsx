export default function ProjectCard({ project }) {
  return (
    <div className="card h-100 shadow-sm">
      <div className="card-body d-flex flex-column">
        <h5 className="card-title fw-bold">{project.title}</h5>
        <p className="card-text text-muted">{project.description}</p>

        <div className="mb-3">
          {project.stack.map((tech, index) => (
            <span key={index} className="badge bg-secondary me-1 mb-1">
              {tech}
            </span>
          ))}
        </div>

        <a
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="btn btn-outline-primary btn-sm mt-auto align-self-start"
        >
          Ver proyecto
        </a>
      </div>
    </div>
  );
}
