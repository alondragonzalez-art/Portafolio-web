import React, { useState } from "react";
import "./tarjetaProyecto.css";

function TarjetaProyecto({ imagenUrl, titulo, descripcion }) {
    const [modalAbierto, setModalAbierto] = useState(false);

    return (
        <>
            <div
                className="tarjeta-proyecto"
                onClick={() => setModalAbierto(true)}
            >
                <div className="contenedor-imagen-proyecto">
                    <img src={imagenUrl} alt={titulo} className="imagen-proyecto" />
                </div>

                <div className="info-proyecto">
                    <h4 className="titulo-trabajo">{titulo}</h4>
                    <p className="descripcion-trabajo">{descripcion}</p>
                </div>
            </div>

            
            {modalAbierto && (
                <div className="modal-fondo" onClick={() => setModalAbierto(false)}>
                    <div className="modal-contenido">
                        <img src={imagenUrl} alt={titulo} className="modal-imagen" />
                        <p className="modal-titulo">{titulo}</p>
                    </div>
                </div>
            )}
        </>
    );
}

export default TarjetaProyecto;
