import {
  FaArrowRight,
  FaCheckCircle,
  FaEnvelope,
  FaFacebookF,
  FaFilePdf,
  FaInstagram,
  FaLightbulb,
  FaLinkedin,
  FaSyncAlt,
  FaTools,
  FaWhatsapp,
  FaWrench,
} from "react-icons/fa";
import {
  enlaceAplicacionCalculadoraPresupuestos,
  enlaceGooglePlayCalculadoraPresupuestos,
} from "../../Datos/CalculadoraPresupuestos";
import Nav from "../Nav/Nav";

const enlacesNavegacion = [
  { destino: "#serviciosSoluciones", texto: "Servicios" },
  { destino: "#casosReales", texto: "Casos reales" },
  { destino: "#formacionSoluciones", texto: "Inteligencia artificial" },
  { destino: "#contactoSoluciones", texto: "Contacto" },
];

const mensajeWhatsApp = "Hola Leo. Vi tu página y me gustaría conversar sobre una aplicación a medida o acompañamiento para usar inteligencia artificial. Te cuento lo que necesito:";
const enlaceWhatsApp = `https://wa.me/59895747743?text=${encodeURIComponent(mensajeWhatsApp)}`;

const servicios = [
  {
    titulo: "Aplicaciones a medida",
    descripcion: "Desarrollo aplicaciones web, Android y de escritorio para organizar información, facilitar tareas y acompañar la forma de trabajar de cada negocio.",
    icono: FaTools,
  },
  {
    titulo: "Acompañamiento en inteligencia artificial",
    descripcion: "Guío a personas y equipos, con o sin experiencia previa, para descubrir cómo usar la IA en sus tareas cotidianas y su trabajo. Trabajamos con herramientas como ChatGPT, Claude y Gemini, según cada necesidad.",
    icono: FaLightbulb,
  },
  {
    titulo: "Mejora de procesos",
    descripcion: "Ayudo a ordenar información, conectar herramientas y simplificar tareas repetitivas. Cuando aporta valor, también incorporo automatizaciones.",
    icono: FaSyncAlt,
  },
];

const problemas = [
  "Información repartida entre papel, planillas y distintas herramientas.",
  "Datos que una persona debe copiar, revisar o preparar todos los días.",
  "Necesidades específicas que no encajan en una solución genérica.",
];

const pasos = [
  "Conversamos sobre tus necesidades y cómo trabajás actualmente.",
  "Identifico oportunidades para simplificar tareas o aprovechar mejor la tecnología.",
  "Propongo una solución o un acompañamiento adaptado a vos o a tu equipo.",
  "Lo ponemos en práctica y lo ajustamos según la experiencia y los resultados.",
];

function SolucionesAMedida() {
  return (
    <>
    <Nav enlaces={enlacesNavegacion} destinoInicio="#inicioSoluciones" />
    <main className="pagina-soluciones-medida">
      <section id="inicioSoluciones" className="portada-soluciones-medida">
        <div>
          <p className="etiqueta-soluciones-medida">Soluciones para procesos reales</p>
          <p className="presentacion-personal-soluciones-medida">
            Soy Leo, desarrollador de aplicaciones y acompañante en el uso práctico de inteligencia artificial.
          </p>
          <h1>¿Tu negocio necesita una herramienta que se adapte a su forma de trabajar?</h1>
          <p className="texto-portada-soluciones-medida">
            Desarrollo aplicaciones web, Android y de escritorio a medida. También
            acompaño a personas y equipos a descubrir cómo la inteligencia artificial
            puede facilitar su trabajo y sus tareas cotidianas.
          </p>
          <div className="acciones-soluciones-medida">
            <a className="boton-soluciones-principal" href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer">
              Contame qué necesitás <FaWhatsapp />
            </a>
            <a className="boton-soluciones-secundario" href="#casosReales">
              Ver casos reales
            </a>
          </div>
        </div>
        <aside className="resumen-portada-soluciones-medida">
          <div className="contenido-resumen-portada-soluciones-medida">
            <div className="contenedor-foto-soluciones-medida">
              <div className="marco-foto-soluciones-medida">
                <div className="orbita-foto-soluciones-medida" />
                <img src="/Imagenes/FotoPerfil.jpeg" alt="Jorge Leonardo Núñez" />
              </div>
            </div>
            <div className="mensaje-portada-soluciones-medida">
              <FaLightbulb aria-hidden="true" />
              <p>
                No se trata de agregar tecnología porque sí. Primero entiendo el
                problema y después elijo la forma más práctica de resolverlo.
              </p>
            </div>
          </div>
        </aside>
      </section>

      <section className="seccion-soluciones-medida seccion-problemas-soluciones-medida">
        <p className="etiqueta-soluciones-medida">Punto de partida</p>
        <h2>Una mejora empieza por entender qué necesitás.</h2>
        <div className="grilla-problemas-soluciones-medida">
          {problemas.map((problema) => (
            <article key={problema}>
              <FaTools aria-hidden="true" />
              <p>{problema}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="serviciosSoluciones" className="seccion-soluciones-medida">
        <p className="etiqueta-soluciones-medida">Cómo puedo ayudarte</p>
        <h2>Primero está el problema. La tecnología viene después.</h2>
        <div className="grilla-servicios-soluciones-medida">
          {servicios.map(({ titulo, descripcion, icono: Icono }) => (
            <article key={titulo}>
              <Icono aria-hidden="true" />
              <h3>{titulo}</h3>
              <p>{descripcion}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="casosReales" className="seccion-soluciones-medida caso-real-soluciones-medida">
        <div className="contenido-caso-soluciones-medida">
          <p className="etiqueta-soluciones-medida">Caso real · Calculadora de presupuestos</p>
          <h2>De una planilla de Excel a presupuestos listos para presentar.</h2>
          <p>
            Un profesional independiente del sector eléctrico preparaba sus
            presupuestos en Excel. Reutilizaba la misma planilla y necesitaba una
            forma más rápida de responder, con un documento claro y profesional
            para entregar a cada cliente.
          </p>
          <p>
            Desarrollé una aplicación a medida que reúne clientes, lugares de
            trabajo, materiales y precios. Permite usar datos guardados o escribir
            conceptos para un potencial cliente, calcular materiales, mano de obra
            y traslado, conservar cada presupuesto y generar su presentación final.
          </p>
          <p>
            La solución ya fue entregada y está disponible tanto en la web como
            en Android, para llevar el mismo flujo al celular.
          </p>
          <div className="enlaces-caso-soluciones-medida">
            <a className="enlace-caso-soluciones-medida" href={enlaceAplicacionCalculadoraPresupuestos} target="_blank" rel="noopener noreferrer">
              Ver versión web <FaArrowRight />
            </a>
            <a className="enlace-caso-soluciones-medida" href={enlaceGooglePlayCalculadoraPresupuestos} target="_blank" rel="noopener noreferrer">
              Descargar en Google Play <FaArrowRight />
            </a>
          </div>
        </div>
        <div className="resultado-caso-soluciones-medida">
          <img src="/Imagenes/CalculadoraPresupuestosIcono.png" alt="Calculadora de presupuestos" />
          <div>
            <span>Resultado</span>
            <p>Presupuestos más rápidos, organizados y con una presentación profesional lista para el cliente.</p>
          </div>
        </div>
      </section>

      <section className="seccion-soluciones-medida caso-real-soluciones-medida">
        <div className="contenido-caso-soluciones-medida">
          <p className="etiqueta-soluciones-medida">Caso real · Bitácora II</p>
          <h2>Del papel a archivos listos para cargar.</h2>
          <p>
            En el sector de repuestos de una empresa uruguaya, las ubicaciones de
            más de 15.000 artículos se anotaban a mano. Después, otra persona debía
            copiar hojas completas a Excel y un solo código incorrecto podía obligar
            a revisar toda la carga.
          </p>
          <p>
            Creé Bitácora II específicamente para ese trabajo: permite registrar y
            consultar ubicaciones, preparar los archivos con la estructura necesaria
            y generar etiquetas. Hoy la utilizan más de diez personas todos los días.
          </p>
          <a
            className="enlace-caso-soluciones-medida"
            href="https://play.google.com/store/apps/details?id=bitacora.v2"
            target="_blank"
            rel="noopener noreferrer"
          >
            Ver Bitácora II en Google Play <FaArrowRight />
          </a>
        </div>
        <div className="resultado-caso-soluciones-medida">
          <img src="/Imagenes/Bitácora-II.png" alt="Aplicación Bitácora II" />
          <div>
            <span>Resultado</span>
            <p>Menos transcripción manual, archivos consistentes y consultas rápidas en una herramienta hecha para ese proceso.</p>
          </div>
        </div>
      </section>

      <section className="seccion-soluciones-medida caso-real-soluciones-medida">
        <div className="contenido-caso-soluciones-medida">
          <p className="etiqueta-soluciones-medida">Caso real · Precio Justo</p>
          <h2>Una aplicación conectada con su web y sus redes.</h2>
          <p>
            Desarrollé Precio Justo, una aplicación web y Android para comparar
            precios, escanear códigos de barras y hacer seguimiento de productos.
            También creé una página web para presentar su propuesta.
          </p>
          <p>
            Como complemento, incorporé un flujo que ayuda a preparar y publicar
            contenido en redes sociales e informa el resultado de cada publicación.
          </p>
          <div className="enlaces-caso-soluciones-medida">
            <a className="enlace-caso-soluciones-medida" href="https://jleonn.github.io/PrecioJustoWeb/#/" target="_blank" rel="noopener noreferrer">
              Ver la web <FaArrowRight />
            </a>
            <a className="enlace-caso-soluciones-medida" href="https://www.facebook.com/profile.php?id=61590710220868" target="_blank" rel="noopener noreferrer">
              <FaFacebookF /> Facebook
            </a>
            <a className="enlace-caso-soluciones-medida" href="https://www.instagram.com/preciojustoapp/" target="_blank" rel="noopener noreferrer">
              <FaInstagram /> Instagram
            </a>
          </div>
        </div>
        <div className="resultado-caso-soluciones-medida">
          <img src="/Imagenes/PrecioJusto-Icono.png" alt="Aplicación Precio Justo" />
          <div>
            <span>Resultado</span>
            <p>Una aplicación para comparar precios, acompañada por una web y herramientas para comunicar su propuesta.</p>
          </div>
        </div>
      </section>

      <section className="seccion-soluciones-medida seccion-proceso-soluciones-medida">
        <p className="etiqueta-soluciones-medida">Forma de trabajo</p>
        <h2>Entender, simplificar, construir y mejorar.</h2>
        <ol>
          {pasos.map((paso, indice) => (
            <li key={paso}>
              <span>0{indice + 1}</span>
              <p>{paso}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mantenimiento-soluciones-medida">
        <FaWrench aria-hidden="true" />
        <div>
          <h2>La entrega no tiene por qué ser el final.</h2>
          <p>
            También puedo acompañar el mantenimiento: corregir problemas,
            actualizar la herramienta y sumar mejoras cuando el uso real muestre
            nuevas necesidades.
          </p>
        </div>
      </section>

      <section id="formacionSoluciones" className="formacion-profesional-soluciones-medida">
        <div>
          <p className="etiqueta-soluciones-medida">Acompañamiento y formación</p>
          <h2>Inteligencia artificial para tus necesidades reales.</h2>
          <p>
            Te acompaño a explorar cómo la IA puede ayudarte a aprender, organizarte,
            resolver tareas o trabajar con mayor facilidad. Adaptamos el acompañamiento
            a tu experiencia y tus objetivos, tanto si venís por tu cuenta como si
            formás parte de un equipo. Mi mayor experiencia está en las herramientas
            de OpenAI; también conozco Claude y Gemini.
          </p>
        </div>
        <div className="certificados-ia-soluciones-medida">
          <a href="/Documentos/CertificadoCursoIA.pdf" target="_blank" rel="noopener noreferrer">
            <FaFilePdf /> Ver certificado de IA
          </a>
          <a href="/Documentos/CertificadoDesarrolloIA.pdf" target="_blank" rel="noopener noreferrer">
            <FaFilePdf /> Ver certificado de desarrollo con IA
          </a>
        </div>
      </section>

      <section id="contactoSoluciones" className="contacto-soluciones-medida">
        <div>
          <p className="etiqueta-soluciones-medida">Hablemos de tu idea</p>
          <h2>¿Qué te gustaría crear o aprender?</h2>
          <p>Contame qué necesitás y conversemos sobre cómo una aplicación o la inteligencia artificial pueden ayudarte.</p>
        </div>
        <div className="acciones-contacto-soluciones-medida">
          <a href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer"><FaWhatsapp /> Contame por WhatsApp</a>
          <a href="mailto:jorgebike.75@gmail.com"><FaEnvelope /> Escribirme por correo</a>
          <a href="https://www.linkedin.com/in/j-l-n-técnico/" target="_blank" rel="noopener noreferrer"><FaLinkedin /> Ver LinkedIn</a>
        </div>
      </section>

      <footer className="pie-soluciones-medida">
        <FaCheckCircle aria-hidden="true" />
        <span>Problemas reales. Soluciones prácticas y hechas a medida.</span>
      </footer>
    </main>
    </>
  );
}

export default SolucionesAMedida;
