import "./Inicio.css";

import captura1 from "../assets/captura-1.png";
import captura2 from "../assets/captura-2.png";
import captura3 from "../assets/captura-3.png";

export default function Inicio() {
  return (
    <main className="pagina">
      <section className="seccion">
        <img src={captura1} alt="Primera captura de la página" />
      </section>

      <section className="seccion">
        <img src={captura2} alt="Segunda captura de la página" />
      </section>

      <section className="seccion ultima-seccion">
        <img src={captura3} alt="Tercera captura de la página" />

        <div className="botones">
          <button className="boton-campus">
            Accede al campus
          </button>

          <button className="boton-registro">
            Regístrate ahora
          </button>
        </div>
      </section>
    </main>
  );
}