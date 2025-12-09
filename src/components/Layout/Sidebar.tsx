import { NavLink } from "react-router-dom";

export default function Sidebar() {
  // Lista de links para deixar o código mais limpo
  const links = [
    { to: "/", icon: "bi-house-door", label: "Início" },
    { to: "/filmes", icon: "bi-film", label: "Filmes" },
    { to: "/salas", icon: "bi-door-closed", label: "Salas" },
    { to: "/sessoes", icon: "bi-calendar-event", label: "Sessões" },
  ];

  return (
    <div className="d-flex flex-column flex-shrink-0 p-3 text-white bg-dark" style={{ width: "280px", minHeight: "100vh" }}>
      {/* Logo / Marca */}
      <a href="/" className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none">
        <i className="bi bi-camera-reels-fill fs-3 me-3 text-primary"></i>
        <span className="fs-4 fw-bold">CineWeb</span>
      </a>
      
      <hr />
      
      {/* Links de Navegação */}
      <ul className="nav nav-pills flex-column mb-auto">
        {links.map((link) => (
          <li className="nav-item mb-2" key={link.to}>
            <NavLink
              to={link.to}
              className={({ isActive }) =>
                `nav-link d-flex align-items-center px-3 py-2 ${
                  isActive ? "active bg-primary" : "text-white"
                }`
              }
              style={{ transition: "all 0.2s" }} // Suaviza o efeito de hover
            >
              <i className={`bi ${link.icon} me-3 fs-5`}></i>
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
      
      <hr />
      
      {/* Área do Usuário (Footer da Sidebar) */}
      <div className="dropdown">
        <a href="#" className="d-flex align-items-center text-white text-decoration-none dropdown-toggle" id="dropdownUser1" data-bs-toggle="dropdown" aria-expanded="false">
          <div className="rounded-circle bg-secondary d-flex justify-content-center align-items-center me-2" style={{width: 32, height: 32}}>
             <i className="bi bi-person-fill"></i>
          </div>
          <strong>Admin</strong>
        </a>
        <ul className="dropdown-menu dropdown-menu-dark text-small shadow" aria-labelledby="dropdownUser1">
          <li><a className="dropdown-item" href="#">Configurações</a></li>
          <li><a className="dropdown-item" href="#">Perfil</a></li>
          <li><hr className="dropdown-divider" /></li>
          <li><a className="dropdown-item" href="#">Sair</a></li>
        </ul>
      </div>
    </div>
  );
}