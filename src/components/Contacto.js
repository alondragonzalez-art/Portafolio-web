import React, { useState } from "react";
import './Contacto.css'
import { FaFacebookF, FaTwitter, FaInstagram, FaEnvelope } from 'react-icons/fa';
import Formulario from "./Formulario";


function Contacto () {
    const [modalAbierto, setModalAbierto] = useState(false);
    return (
        <section className="seccion-contacto">
            <h2>CONTACTO</h2>
            <div className="contenedor-info-contacto">
                <div className="redes-contacto">
                    <p className="contacto-item">
                        <span className=" icono-placeholder"><FaFacebookF /></span> @Chirimoyaaa
                    </p>
                    <p className="contacto-item">
                        <span className="icono-placeholder"><FaTwitter /></span> @Chirimoyaaa_
                    </p>
                    <p className="contacto-item">
                        <span className="icono-placeholder"><FaInstagram /></span> @_.Chirimoyaaa._
                    </p>
                </div>
                <div className="gmail-info">
                    <p className="contacto-item">
                        <span className="icono-placeholder"><FaEnvelope /></span> alondrisgv@gmail.com
                    </p>
                </div>
            </div>
            <button className="boton-trabaja-conmigo" onClick={() => setModalAbierto(true)}
                >Trabaja conmigo
            </button>
            <Formulario
                abierto={modalAbierto}
                cerrar={() => setModalAbierto(false)}
            />

        </section>
    );
}      
  
export default Contacto