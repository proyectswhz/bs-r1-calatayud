export default function Navbar() {
  return (
    <nav className="navbar navbar-expand navbar-dark bg-dark sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold" href="#inicio">
          MiPortfolio
        </a>
        <ul className="navbar-nav ms-auto flex-wrap">
          <li className="nav-item">
            <a className="nav-link" href="#inicio">
              Inicio
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#sobre-mi">
              Sobre Mí
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#habilidades">
              Habilidades
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#proyectos">
              Proyectos
            </a>
          </li>
          <li className="nav-item">
            <a className="nav-link" href="#contacto">
              Contacto
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
