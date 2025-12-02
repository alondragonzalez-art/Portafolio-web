import React, { useState } from "react";
import "./Formulario.css";

function Formulario({ abierto, cerrar }) {
    const [enviado, setEnviado] = useState(false);

    const manejarEnvio = (e) => {
        e.preventDefault();
        setEnviado(true);

        setTimeout(() => {
            setEnviado(false);
            cerrar();
        }, 2000);
    };

    if (!abierto) return null;

    return (
        <div className="formulario-fondo" onClick={cerrar}>
            <div 
                className="formulario-contenido" 
                onClick={(e) => e.stopPropagation()}
            >
                {!enviado ? (
                    <>
                        <h2>Trabaja conmigo</h2>

                        <form onSubmit={manejarEnvio} className="formulario">
                            <label>Nombre</label>
                            <input type="text" required />

                            <label>Email</label>
                            <input type="email" required />

                            <label>Mensaje</label>
                            <textarea required></textarea>

                            <button type="submit" className="btn-enviar-formulario">
                                Enviar
                            </button>
                        </form>

                        <button className="btn-cerrar-formulario" onClick={cerrar}>
                            Cerrar
                        </button>
                    </>
                ) : (
                    <div className="mensaje-enviado">
                        <p>¡Gracias! Me contactaré contigo pronto 💛</p>
                    </div>
                )}
            </div>
        </div>
    );
}

export default Formulario;
