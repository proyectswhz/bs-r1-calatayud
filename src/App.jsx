import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import ProjectCard from "./components/ProjectCard";
import Footer from "./components/Footer";
import { skills, projects, socialLinks } from "./data/portfolioData";

export default function App() {
  return (
    <div>
      <Navbar />

      <main>
        <Hero />

        <section id="sobre-mi" className="container py-5">
          <h2 className="fw-bold mb-3 text-dark">Sobre mí</h2>
          <p className="text-muted mb-0">
            Perfil de desarrollo web centrado en interfaces limpias, responsive
            y fáciles de mantener con React y Bootstrap.
          </p>
        </section>

        <Skills skills={skills} />

        <section id="proyectos" className="container py-5">
          <h2 className="fw-bold mb-4 text-dark">Proyectos</h2>
          <div className="row g-4">
            {projects.map((project) => (
              <div key={project.id} className="col-12 col-md-6 col-lg-4">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </section>
      </main>

      <Footer socialLinks={socialLinks} />
    </div>
  );
}
