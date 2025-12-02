
import React, { useState } from "react";

import './Header.css'
import logoChirimoya from '../assets/logo_chirimoya.png'
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import Formulario from "./Formulario";


function Header ({alNavegar}) {
    const [modalAbierto, setModalAbierto] = useState(false);

    return(
        <header className="header-principal">
            <div className="contenedor-superior-header">
        
        
             <div className="iconos-sociales">
                <a href="#" target="_blank" className="icono-social"><FaFacebookF /></a>
                <a href="#" target="_blank" className="icono-social"><FaTwitter /></a>
                <a href="#" target="_blank" className="icono-social"><FaInstagram /></a>
            </div>

        
            <button className="boton-cta boton-header"
                onClick={() => setModalAbierto(true)}
                >Trabaja conmigo
            </button>

            </div>

    
            <div className="contenedor-logo">
                <img src={logoChirimoya} alt="Logo de Chirimoya" className="logo-imagen" />
            </div>

    
            <nav className="navegacion-principal">
                <button onClick={() => alNavegar('sobremi')}>Sobre mí</button>
                <button onClick={() => alNavegar('proyectos')}>Proyectos</button>
                <button onClick={() => alNavegar('contacto')}>Contacto</button>
            </nav>
            <Formulario
                abierto={modalAbierto}
                cerrar={() => setModalAbierto(false)}
            />

        </header>
        

    )
}
export default Header