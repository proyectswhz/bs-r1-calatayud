export default function Hero() {
  return (
    <header id="inicio" className="bg-light py-5">
      <div className="container">
        <div className="row align-items-center justify-content-center text-center gy-4">
          <div className="col-12 col-md-4">
            <img
              src="https://placehold.co/180x180"
              alt="Foto de perfil"
              className="img-fluid rounded-circle shadow-sm"
            />
          </div>
          <div className="col-12 col-md-8 text-md-start">
            <h1 className="display-5 fw-bold mb-2 text-dark">Álex Mora</h1>
            <p className="lead text-muted mb-0">
              Desarrollador web construyendo interfaces limpias, accesibles y
              adaptables.
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}
