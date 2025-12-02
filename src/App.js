import React, { useState } from "react";
import "./components/general.css";
import Header from "./components/Header";
import SobreMi from "./components/SobreMi";
import Proyectos from "./components/Proyectos";
import Contacto from "./components/Contacto";

function App() {
  const [vistaActual, setVistaActual] = useState("sobremi");

  const renderizarContenido = () => {
    switch (vistaActual) {
      case "sobremi":
        return <SobreMi />;
      case "proyectos":
        return <Proyectos />;
      case "contacto":
        return <Contacto />;
      default:
        return <SobreMi />;
    }
  };

  return (
    <div className="portafolio-app">
      <Header alNavegar={setVistaActual} />
      <main className="contenido-principal">{renderizarContenido()}</main>
    </div>
  );
}

export default App;
