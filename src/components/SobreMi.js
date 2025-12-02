
import React from "react";
import './SobreMi.css'
import logoChirimoya from '../assets/logo_chirimoya.png'

function SobreMi() {
  return (
    <section className="seccion-sobre-mi-contenedor"> 
        
        <div className="logo-decorativo-sobremi">
            
             <img src={logoChirimoya} alt="Logo decorativo Chirimoia" className="logo-seccion-central" />
             
        </div>

        <div className="seccion-sobre-mi-contenido"> 
            <h2 className="titulo-seccion">SOBRE MÍ</h2> 
            
            <p>
            Como diseñadora gráfica, tengo una sensibilidad visual muy marcada hacia lo narrativo, lo emocional y lo estético. 
            Me gusta que cada proyecto tenga un propósito más allá de lo visual: que cuente algo,
            que abra una atmósfera y que despierte una sensación clara en quien lo ve. 
            </p>
            
            <p>
            Mi trabajo combina una mirada artística intuitiva con una base técnica que he ido fortaleciendo,
             especialmente en herramientas digitales como Photoshop, Illustrator, Processing y ahora React. 
             Siempre busco que mis diseños tengan coherencia, intención y un toque personal.
            </p>
            
            <p>
            Me atraen naturalmente los proyectos donde puedo explorar conceptos,
             identidades y emociones: desde packaging hasta editorial, campañas 360,
              ilustración y visuales experimentales. Trabajo con paletas cálidas, 
              composiciones limpias y una dirección de arte que mezcla lo narrativo con lo gráfico. 
              Me gusta trabajar el detalle, construir “mundos” visuales y generar experiencias estéticas que se sientan honestas y propias.
            </p>
        </div>
    </section>
  );
}

export default SobreMi;