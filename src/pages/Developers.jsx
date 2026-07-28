import "./Developers.css";
import dev1 from "../assets/Luis.png";
import dev2 from "../assets/Jose.png";
import dev3 from "../assets/Yonier.png";
import dev4 from "../assets/reinaldo.png";
import {
  FaLinkedinIn,
  FaTwitter,
  FaGithub
} from "react-icons/fa";

const developers = [
  {
    nombre: "Luis Zapata",
    cargo: "CEO",
    descripcion:
      "Visionario y fundador del proyecto. Se encarga de establecer la estrategia, alianzas y el crecimiento de la comunidad.",
    imagen:dev1
  },
  {
    nombre: "Juan Jose",
    cargo: "CTO",
    descripcion:
      "Responsable de toda la infraestructura tecnológica, arquitectura del software y coordinación del equipo técnico.",
    imagen:dev2
  },
  {
    nombre: "Reinaldo Picado",
    cargo: "COO",
    descripcion:
      "Gestiona las operaciones internas, la organización de proyectos y el cumplimiento de objetivos del equipo.",
    imagen:dev4
  },
  {
    nombre: "Yoiner Riveros",
    cargo: "Senior Frontend Developer",
    descripcion:
      "Especialista en React, UX/UI y desarrollo de interfaces modernas con un enfoque centrado en la experiencia del usuario.",
    imagen:dev3
}
];

export default function Developers() {
  return (
    <section className="developers">

      <p className="subtitle">
        CONOCE A LOS ROCKSTARS DE ADEMASS, Y CONVIÉRTETE EN UNO DE ELLOS.
      </p>

      <button className="community-btn">
        VER MIEMBROS DE LA COMUNIDAD CON MAYOR REPUTACIÓN
      </button>

      <h2>Developers</h2>

      <div className="developers-grid">

        {developers.map((dev, index) => (

          <div className="developer-card" key={index}>

            <img src={dev.imagen} alt={dev.nombre} />

            <h3>{dev.nombre}</h3>

            <span>{dev.cargo}</span>

            <p>{dev.descripcion}</p>

            <div className="social">

              <a href="#">
                <FaTwitter />
              </a>

              <a href="#">
                <FaLinkedinIn />
              </a>

              <a href="#">
                <FaGithub />
              </a>

            </div>

          </div>

        ))}

      </div>

      {/* NUEVA SECCIÓN DE TESTIMONIOS */}

      <section className="testimonials">

        <p className="testimonial-subtitle">
          NO TIENES POR QUÉ CREERNOS PERO...
        </p>

        <h2>
          Parece que hablan bien de nosotros
        </h2>


        <div className="testimonial-container">

          <div className="testimonial-card">
            <p>
              «Cursos y Talleres Profesionales, de alta calidad,
              manejo impecable de las tecnologías; te enseñan los
              temas a fondo, bien explicados, y usando las buenas
              prácticas de cada lenguaje o herramienta.»
            </p>

            <h4>Zenen Peraza</h4>
            <span>Estudiante</span>
          </div>


          <div className="testimonial-card">
            <p>
              «Curso Profesional y Palabras Mayores son frases que
              se adaptan al 100% al contenido de esta plataforma.
              Es excelente la forma de explicar entrando en los detalles.»
            </p>

            <h4>Iván Martínez</h4>
            <span>Estudiante</span>
          </div>


          <div className="testimonial-card">
            <p>
              «Excelente, me ha encantado la forma de explicar,
              contenido del curso muy valioso, daros las gracias
              por vuestro tiempo y dedicación.»
            </p>

            <h4>Antonio Marín</h4>
            <span>Estudiante</span>
          </div>


        </div>


        <button className="testimonial-btn">
          Ver más
        </button>


      </section>


    </section>
  );
}