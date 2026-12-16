import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Nav({ enlaces = [
  { destino: "#proyectos", texto: "Proyectos" },
  { destino: "#servicios", texto: "Cómo puedo aportar" },
  { destino: "#sobreMi", texto: "Sobre mí" },
  { destino: "#contacto", texto: "Contacto" },
], destinoInicio = "#inicio" }) {
  const [menuAbierto, setMenuAbierto] = useState(false);

  const cerrarMenu = () => setMenuAbierto(false);

  return (
    <nav className="navegacionPrincipal" aria-label="Navegación principal">
      <div className="contenedorNavegacion">
        <a className="marcaNavegacion" href={destinoInicio} onClick={cerrarMenu}>
          <span>JL</span>
          <span className="marcaNavegacionTexto">Jorge Leonardo Núñez</span>
        </a>
        <button
          className="botonMenu"
          type="button"
          aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuAbierto}
          aria-controls="enlacesNavegacion"
          onClick={() => setMenuAbierto(!menuAbierto)}
        >
          {menuAbierto ? <FaTimes /> : <FaBars />}
        </button>
        <div id="enlacesNavegacion" className={`enlacesNavegacion ${menuAbierto ? "abierto" : ""}`}>
          {enlaces.map(({ destino, texto }) => (
            <a key={destino} href={destino} onClick={cerrarMenu}>{texto}</a>
          ))}
        </div>
      </div>
    </nav>
  );
}

export default Nav;
