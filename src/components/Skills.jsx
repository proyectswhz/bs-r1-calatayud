export default function Skills({ skills }) {
  return (
    <section id="habilidades" className="py-5">
      <div className="container">
        <h2 className="fw-bold mb-4 text-dark">Habilidades</h2>
        <div className="row justify-content-center">
          <div className="col-12 col-md-10 col-lg-8">
            {skills.map((skill) => (
              <div key={skill.id} className="mb-3">
                <div className="d-flex justify-content-between mb-1">
                  <span className="fw-semibold">{skill.name}</span>
                  <span className="text-muted">{skill.level}%</span>
                </div>
                <div
                  className="progress"
                  role="progressbar"
                  aria-label={skill.name}
                  aria-valuenow={skill.level}
                  aria-valuemin="0"
                  aria-valuemax="100"
                >
                  <div
                    className="progress-bar bg-primary"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
