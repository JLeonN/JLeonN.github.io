import { FaBrain, FaCode, FaLightbulb, FaUsers } from "react-icons/fa";

const servicios = [
  {
    titulo: "Desarrollo de aplicaciones",
    descripcion: "Creo y mejoro aplicaciones web, Android y de escritorio, atendiendo a las necesidades de quienes las utilizan.",
    icono: FaCode,
  },
  {
    titulo: "Acompañamiento en IA",
    descripcion: "Me interesa guiar a personas con distintos niveles de experiencia para que descubran cómo la IA puede ayudarlas en su trabajo.",
    icono: FaBrain,
  },
  {
    titulo: "Mejora de procesos",
    descripcion: "Observo cómo trabaja el equipo, identifico oportunidades y propongo herramientas o automatizaciones que simplifiquen las tareas.",
    icono: FaLightbulb,
  },
  {
    titulo: "Aprendizaje en equipo",
    descripcion: "Comparto conocimientos, escucho a mis compañeros y sigo aprendiendo para incorporar tecnologías que aporten valor.",
    icono: FaUsers,
  },
];

function Servicios() {
  return (
    <section id="servicios" className="seccionPrincipal seccionServicios">
      <div className="contenedorPrincipal">
        <p className="etiquetaSeccion">Cómo puedo aportar</p>
        <h2>Desarrollo, aprendizaje y mejora continua</h2>
        <p className="introduccionSeccion">
          Quiero aportar mis conocimientos a un equipo de tecnología o ayudar a
          personas de otros sectores a aprovechar la inteligencia artificial en
          sus tareas diarias.
        </p>
        <div className="grillaServicios">
          {servicios.map(({ titulo, descripcion, icono: Icono }) => (
            <article className="tarjetaServicio" key={titulo}>
              <Icono aria-hidden="true" />
              <h3>{titulo}</h3>
              <p>{descripcion}</p>
            </article>
          ))}
        </div>
        <div className="acompanamiento-ia-equipo">
          <p className="etiquetaSeccion">Inteligencia artificial para equipos</p>
          <h3>Aprender a usar la IA en el trabajo diario</h3>
          <p>
            Me interesa acompañar a personas y equipos de cualquier sector,
            tengan o no experiencia previa, para descubrir cómo la IA puede
            ayudarlos en sus tareas. La idea es compartir conocimientos, explorar
            herramientas y seguir aprendiendo juntos a medida que evolucionan.
          </p>
        </div>
      </div>
    </section>
  );
}

export default Servicios;
