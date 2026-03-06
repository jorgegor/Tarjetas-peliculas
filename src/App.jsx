import TarjetaPeliculas from "./TarjetaPeliculas";
import "./App.css";

function App() {
  const peliculas = [
    { titulo: "El Padrino", año: "1972", genero: "Drama", calificacion: 9.2, disponible: true },
    { titulo: "El Padrino II", año: "1974", genero: "Drama", calificacion: 9.0, disponible: false },
    { titulo: "El Padrino III", año: "1990", genero: "Drama", calificacion: 7.3, disponible: true },
    { titulo: "El Señor de los Anillos", año: "2001", genero: "Fantasía", calificacion: 8.8, disponible: true },
    { titulo: "El Rey León", año: "1994", genero: "Animación", calificacion: 8.5, disponible: false },
    { titulo: "Titanic", año: "1997", genero: "Drama", calificacion: 7.8, disponible: true }
  ];

  return (
    <div className="app-wrapper">
      <div className="contenedor-tarjetas">
        {peliculas.map((pelicula, index) => (
          <TarjetaPeliculas
            key={index}
            titulo={pelicula.titulo}
            año={pelicula.año}
            genero={pelicula.genero}
            calificacion={pelicula.calificacion}
            disponible={pelicula.disponible}
          />
        ))}
      </div>
    </div>
  );
}

export default App;
