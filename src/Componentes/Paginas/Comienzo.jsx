import { FaArrowDown, FaFileDownload, FaFilePdf, FaLinkedin } from "react-icons/fa";

function Comienzo() {
  return (
    <section id="inicio" className="seccionPortada">
      <div className="resplandorPortada resplandorPortadaUno" />
      <div className="resplandorPortada resplandorPortadaDos" />
      <div className="contenedorPrincipal contenidoPortada">
        <div className="presentacionPortada">
          <p className="etiquetaPortada">Desarrollo de software e inteligencia artificial</p>
          <h1>Jorge Leonardo <span>Núñez</span></h1>
          <p className="descripcionPortada">
            Busco integrarme a una empresa de tecnología para desarrollar
            aplicaciones, aprender junto al equipo y crear soluciones útiles.
          </p>
          <p className="detallePortada">
            También me interesa acompañar a equipos de otras empresas en el uso
            práctico de la inteligencia artificial, ayudándolos a aprender y
            descubrir cómo aplicarla en su trabajo.
          </p>
          <div className="accionesPortada">
            <a
              className="botonPrincipal"
              href="https://www.linkedin.com/in/j-l-n-técnico/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin /> Conectar por LinkedIn
            </a>
            <a
              className="botonSecundario"
              href="/C.V/C.V.Programación.pdf"
              download="CV - Jorge Leonardo Núñez.pdf"
            >
              <FaFileDownload /> Ver mi CV
            </a>
          </div>
          <div className="formacion-ia-portada">
            <p>Formación continua en inteligencia artificial</p>
            <span>
              Estudio y aplico IA para crear soluciones, compartir conocimientos
              y acompañar a las personas en su aprendizaje.
            </span>
            <div className="certificados-ia-portada">
              <a href="/Documentos/CertificadoCursoIA.pdf" target="_blank" rel="noopener noreferrer">
                <FaFilePdf /> Curso de IA
              </a>
              <a href="/Documentos/CertificadoDesarrolloIA.pdf" target="_blank" rel="noopener noreferrer">
                <FaFilePdf /> Desarrollo con IA
              </a>
            </div>
          </div>
        </div>
        <div className="marcoFotoPerfil">
          <div className="orbitaFoto" />
          <img src="/Imagenes/FotoPerfil.jpeg" alt="Jorge Leonardo Núñez" />
          <p>Desarrollo · IA · Aprendizaje</p>
        </div>
      </div>
      <a className="indicadorDesplazamiento" href="#casoBitacora" aria-label="Ir al caso destacado">
        <span>Explorar</span>
        <FaArrowDown />
      </a>
    </section>
  );
}

export default Comienzo;
