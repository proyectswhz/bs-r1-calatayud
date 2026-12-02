export default function Footer({ socialLinks = [] }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer id="contacto" className="bg-dark text-white py-4 mt-5">
      <div className="container text-center">
        <div className="mb-3">
          {socialLinks.map((link) => (
            <a
              key={link.id}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="text-white text-decoration-none me-3"
            >
              {link.name}
            </a>
          ))}
        </div>
        <p className="mb-0 text-muted small">
          &copy; {currentYear} Álex Mora. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
