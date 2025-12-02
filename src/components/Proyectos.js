
import React, { useState } from "react";
import "./Proyectos.css";
import TarjetaProyecto from "./TarjetaProyecto";

//IMÁGENES (
import aficheFinalPerfectBlue from "../assets/afiche final perfect blue.jpg";
import ArteFinalPikmin from "../assets/ArteFinal_pikmin.jpg";
import PikminLandingPage from "../assets/landing page pikmin.jpg";
import Purrfect from "../assets/purrrfect.jpg";
import recortes from "../assets/recortes.jpg";
import viflomax1 from "../assets/viflomax 1.jpg";
import viflomax2 from "../assets/viflomax 2.jpg";
import viflomax3 from "../assets/viflomax 3.jpg";
import BurbujayAsher from "../assets/burbuja y asher.jpg";
import laLineaVerde from "../assets/la linea verde.jpg";
import mujerEnElAgua from "../assets/mujer en el agua.jpg"
import Monograma from "../assets/lámina monograma.jpg";
import Benedetti from "../assets/Lámina rótulo mario benedetti.jpg";
import Riso from "../assets/Risografia.jpg";
import Mano1 from "../assets/mano 1.png";

//key para filtrado y label para mostrar
const categorias = [
  { key: "afiches", label: "Afiches" },
  { key: "pinturas", label: "Pinturas" },
  { key: "audiovisual", label: "Audiovisual" },
  { key: "risografia", label: "Risografía" },
  { key: "editorial", label: "Editorial" },
  { key: "visualizacion", label: "Visualización" },
];


const Proyectos_muestra = [
    //AFICHES
  { id: 1, categoria: "afiches", titulo: "Perfect Blue", descripcion: "Reinterpretación de poster de Perfect Blue", imagen: aficheFinalPerfectBlue },
  { id: 2, categoria: "afiches", titulo: "Pikmin", descripcion: "Pikmin en lo salvaje", imagen: ArteFinalPikmin },
  { id: 3, categoria: "afiches", titulo: "Pikmin Landing Page", descripcion: "Landing page Pikmin", imagen: PikminLandingPage },
  { id: 4, categoria: "afiches", titulo: "Purrrfect", descripcion: "Suplemento alimenticio para gatos", imagen: Purrfect },
  { id: 5, categoria: "afiches", titulo: "Recortes", descripcion: "Pieza gráfica utilizando papel", imagen: recortes },
  { id: 6, categoria: "afiches", titulo: "Viflomax 1", descripcion: "Afiche Viflomax - versión 1", imagen: viflomax1 },
  { id: 7, categoria: "afiches", titulo: "Viflomax 2", descripcion: "Afiche Viflomax - versión 2", imagen: viflomax2 },
  { id: 8, categoria: "afiches", titulo: "Viflomax 3", descripcion: "Afiche Viflomax - versión 3", imagen: viflomax3 },

  // PINTURAS
  { id: 9, categoria: "pinturas", titulo: "Burbuja y Asher", descripcion: "Oleo digital, Photoshop", imagen: BurbujayAsher },
  { id: 10, categoria: "pinturas", titulo: "La línea verde", descripcion: "Imitación de Henrie Matisse- La línea Verde", imagen: laLineaVerde },
  { id: 11, categoria: "pinturas", titulo: "Mujer en el agua", descripcion: "Pintura digital, Illustrator.", imagen: mujerEnElAgua },

  //EDITORIAL
  { id: 12, categoria: "editorial", titulo: "Monograma Personal", descripcion: "Creación de identidad visual a través de monograma con letras A, G, V", imagen: Monograma },
  { id: 13, categoria: "editorial", titulo: "Rótulo Mario Benedetti", descripcion: "Implementación de técnica de rotulado e implementación en portadas", imagen: Benedetti},

  //RISOGRAFIA
  { id: 14, categoria: "risografia", titulo: "Etiqueta", descripcion: "Etiqueta personal para imprimir en risografía", imagen: Riso},

  // VISUALIZACIÓN 
  { id: 15, categoria: "visualizacion", titulo: "Impronta de una mente ansiosa", descripcion: "Recurso gráfico para la visualización de datos del proyecto: Impronta de una mente ansiosa", imagen: Mano1},

];

function Proyectos() {
  //categoría seleccionada por su key
  const [categoriaActiva, setCategoriaActiva] = useState("afiches");

  // Filtrar proyectos
  const trabajosFiltrados = Proyectos_muestra.filter(
    (trabajo) => trabajo.categoria === categoriaActiva
  );

  return (
    <section className="seccion-proyectos">
      <nav className="menu-categorias" role="tablist" aria-label="Categorías de proyectos">
        {categorias.map((categoria) => (
          <button
            key={categoria.key}
            className={`categoria-boton ${categoriaActiva === categoria.key ? "categoria-activa" : ""}`}
            onClick={() => setCategoriaActiva(categoria.key)}
            title={categoria.label}
            aria-pressed={categoriaActiva === categoria.key}
          >
            {categoria.label}
          </button>
        ))}
      </nav>

      <div className="contenedor-trabajos">
        <h3 className="titulo-seccion-trabajos">{categorias.find(c => c.key === categoriaActiva)?.label}</h3>

        {trabajosFiltrados.length === 0 ? (
          <p className="mensaje-ningun-trabajo">No hay proyectos para esta categoría todavía.</p>
        ) : (
          <div className="galeria-proyectos">
            {trabajosFiltrados.map((trabajo) => (
              <TarjetaProyecto
                key={trabajo.id}
                imagenUrl={trabajo.imagen}
                titulo={trabajo.titulo}
                descripcion={trabajo.descripcion}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Proyectos;
