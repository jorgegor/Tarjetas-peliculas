import "./TarjetaPeliculas.css";

const TarjetaPeliculas = ({ titulo, año, genero, calificacion, disponible }) => {
    const getIcon = (generoPelicula) => {
        const genero = generoPelicula.toLowerCase();
        if (genero === "drama") return "🎬";
        if (genero === "comedia") return "😂";
        if (genero === "acción" || genero === "accion") return "💥";
        if (genero === "fantasia" || genero === "fantasía") return "🧙‍♂️";
        if (genero === "terror") return "👻";
        if (genero === "animación" || genero === "animacion") return "🐭";
        return "🎬";
    };  

    return (
        <div className="tarjeta">
            <div className="foto">
                {getIcon(genero)}
            </div>
            <h2>{titulo}</h2>

            <div className="badge">
                <p className="tipo-raza">{año} - {genero}</p>
                <p className="calificacion">Calificación: {calificacion}/10</p>
            </div>

            <button className={`btn-disponible ${disponible ? "disponible" : "no-disponible"}`}>
                {disponible ? "Disponible" : "No disponible"}
            </button>
        </div>
    );
};

export default TarjetaPeliculas;