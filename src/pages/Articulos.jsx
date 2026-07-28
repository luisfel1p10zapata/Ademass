import './Articulos.css'
import img1 from '../assets/Img1.jpeg'
import img2 from '../assets/Img2.jpeg'
import img3 from '../assets/Img3.jpeg'

const articulos = [
  {
    id: 1,
    imagen: img1,
    titulo: 'Ademass en el Web Summit 2023: ¡Qué Traemos para la Comunidad Dev!',
    descripcion: 'Conexión con líderes tecnológicos, aprendizajes sobre IA y que traemos para la comunidad Dev ¿Qué se aprendió? y ¿Que cosas llegarán en el futuro?'
  },
  {
    id: 2,
    imagen: img2,
    titulo: 'Ademass: Formación Tecnológica Gratuita y Empleo – Diario SUR',
    descripcion: 'Ademass está revolucionando la formación tecnológica gratuita y es reconocida en el Diario SUR avalando su impacto.'
  },
  {
    id: 3,
    imagen: img3,
    titulo: '¡Todo Sobre Numpy! Consejos y Actualizaciones',
    descripcion: 'Numpy: desde la manipulación básica de arrays hasta técnicas avanzadas y optimización en el análisis de datos con Python.'
  }
]

export default function Articulos() {
  return (
    <section className="blog-section">
      <p className="blog-eyebrow">
        NUESTRO BLOG. PARA CONTARTE COSILLAS Y POSICIONAR UN POCO EL SEO, QUE NOS VIENE BIEN A TODOS &nbsp;:D
      </p>
      <h2 className="blog-titulo">Últimos Artículos</h2>

      <div className="blog-grid">
        {articulos.map((articulo) => (
          <article className="blog-card" key={articulo.id}>
            <img src={articulo.imagen} alt={articulo.titulo} className="blog-card-img" />
            <div className="blog-card-body">
              <h3 className="blog-card-titulo">{articulo.titulo}</h3>
              <p className="blog-card-desc">{articulo.descripcion}</p>
            </div>
          </article>
        ))}
      </div>

      <button className="blog-boton">VER MÁS</button>
    </section>
  )
}