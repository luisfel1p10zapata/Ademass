import React from "react";

function Info() {
  return (
    <>
      <style>{`
        body {
          font-family: "Poppins", sans-serif;
          background-color: #f7f9fb;
          margin: 0;
        }

        /* ===== Sección Pilares ===== */
        .pilares-section {
          background-color: #f7f9fb;
        }

        .pilares-kicker {
          color: #c7cdd4;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .pilares-title {
          color: #c7d92e;
          font-weight: 700;
          font-size: 2rem;
        }

        .pilar-card {
          background-color: #ffffff;
          border-radius: 14px;
          box-shadow: 0 4px 18px rgba(0, 0, 0, 0.05);
          transition: transform 0.2s ease, box-shadow 0.2s ease;
        }

        .pilar-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
        }

        .pilar-icon {
          font-size: 2.5rem;
          color: #3aa9c9;
        }

        .pilar-title {
          color: #3d4a5c;
          font-weight: 600;
        }

        .pilar-text {
          color: #8a94a3;
          font-size: 0.9rem;
          line-height: 1.5;
        }

        .btn-outline-accede {
          border: 1.5px solid #c7d92e;
          color: #b7c400;
          border-radius: 30px;
          padding: 0.6rem 2rem;
          font-weight: 600;
          font-size: 0.85rem;
          letter-spacing: 0.03em;
          background-color: transparent;
        }

        .btn-outline-accede:hover {
          background-color: #c7d92e;
          color: #ffffff;
        }

        /* ===== Sección Discord ===== */
        .discord-section {
          background: linear-gradient(90deg, #f3a15a 0%, #f7b26e 100%);
        }

        .discord-kicker {
          color: rgba(255, 255, 255, 0.75);
          font-size: 0.7rem;
          font-weight: 600;
          letter-spacing: 0.05em;
          text-transform: uppercase;
          margin-bottom: 0.5rem;
        }

        .discord-title {
          color: #ffffff;
          font-weight: 700;
          font-size: 2rem;
        }

        .discord-text {
          color: rgba(255, 255, 255, 0.9);
          font-size: 0.9rem;
          line-height: 1.6;
          max-width: 480px;
        }

        .btn-discord {
          background-color: #ffffff;
          color: #e8973f;
          border-radius: 30px;
          padding: 0.7rem 1.8rem;
          font-weight: 600;
          font-size: 0.8rem;
          letter-spacing: 0.03em;
          border: none;
        }

        .btn-discord:hover {
          background-color: #fff3e6;
          color: #d97f27;
        }

        /* Reemplaza este bloque .discord-image-placeholder por tu <img> */
        .discord-image-placeholder {
          width: 100%;
          max-width: 360px;
          height: 260px;
          border: 2px dashed rgba(255, 255, 255, 0.7);
          border-radius: 16px;
          color: rgba(255, 255, 255, 0.85);
          font-weight: 600;
          font-size: 0.9rem;
          background-color: rgba(255, 255, 255, 0.08);
        }

        .discord-section img {
          max-width: 360px;
          width: 100%;
        }
      `}</style>

      {/* ===== Sección: Los Pilares de nuestra Comunidad ===== */}
      <section className="pilares-section py-5">
        <div className="container text-center">
          <p className="pilares-kicker">CONOCE ADEMASS Y EMPIEZA YA CON TU FORMACIÓN TECH.</p>
          <h2 className="pilares-title mb-5">Los Pilares de nuestra Comunidad</h2>

          <div className="row row-cols-1 row-cols-md-3 g-4 justify-content-center">
            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-mortarboard pilar-icon"></i>
                <h5 className="pilar-title mt-3">Formación</h5>
                <p className="pilar-text">
                  Categorizada por hojas de ruta según especialidad, de cero a experto. Todo
                  ordenado para que tan solo tengas que preocuparte de una cosa: Estudiar.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-laptop pilar-icon"></i>
                <h5 className="pilar-title mt-3">Prácticas y Empleo</h5>
                <p className="pilar-text">
                  Amplía tu formación desarrollando proyectos reales en equipos de trabajo
                  supervisados. Y no olvides rellenar tu perfil de empleo.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-award pilar-icon"></i>
                <h5 className="pilar-title mt-3">Certificaciones</h5>
                <p className="pilar-text">
                  Acredita todo aquello que sabes pasando nuestros exámenes de certificación,
                  y obtén tu diploma acreditativo. ¡Que sepan lo que sabes!
                </p>
              </div>
            </div>

            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-signpost-split pilar-icon"></i>
                <h5 className="pilar-title mt-3">Ademass ProDev</h5>
                <p className="pilar-text">
                  Únete a nuestro programa de formación avanzada y da un salto más en la
                  carrera. Disfruta de un montón de servicios exclusivos para ti.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-camera-video-off pilar-icon"></i>
                <h5 className="pilar-title mt-3">Cursos Gratuitos</h5>
                <p className="pilar-text">
                  Más de 52 cursos y talleres gratuitos disponibles para que puedas formarte
                  desde cero y a tu ritmo. Y seguimos ampliando la oferta.
                </p>
              </div>
            </div>

            <div className="col">
              <div className="pilar-card h-100 p-4">
                <i className="bi bi-people pilar-icon"></i>
                <h5 className="pilar-title mt-3">Comunidad</h5>
                <p className="pilar-text">
                  El alma de Ademass somos todos y cada uno de los devs que la conformamos.
                  Una comunidad sana y unida bajo el propósito de poder mejorar juntos.
                </p>
              </div>
            </div>
          </div>

          <button type="button" className="btn btn-outline-accede mt-5">
            ACCEDE AL CAMPUS
          </button>
        </div>
      </section>

      {/* ===== Sección: Tenemos Discord ===== */}
      <section className="discord-section py-5">
        <div className="container">
          <div className="row align-items-center">
            <div className="col-md-6 mb-4 mb-md-0">
              <p className="discord-kicker">NOSOTROS LO LLAMAMOS LA CAFETERÍA</p>
              <h2 className="discord-title mb-3">
                Tenemos Discord <span>:)</span>
              </h2>
              <p className="discord-text">
                Entra en nuestro discord. Conoce a otros desarrolladores como tú,
                chatea de chill en los off-topic, conoce a nuestro equipo, súmate a
                proyectos, resuelve dudas, realiza sugerencias… ¡lo que prefieras!
                Discord es nuestra cafetería, un punto de encuentro en la red para
                charlar y hablar tanto de aquello que estamos desarrollando como de
                cualquier otra cosa.
              </p>
              <button type="button" className="btn btn-discord mt-2">
                ÚNETE A NUESTRO DISCORD
              </button>
            </div>

           <div className="col-md-6 text-center">
  <img
    src="/assets/discord-illustration.png"
    alt="Ilustración Discord"
    className="img-fluid"
  />
</div>
          </div>
        </div>
      </section>
    </>
  );
}

export default Info;
