'use client'

import { useState } from "react";

export default function Page() {
  const [nombre, setNombre] = useState("");
  const [direccion, setDireccion] = useState("");
  const [email, setEmail] = useState("");
  const [resumen, setResumen] = useState("");
  const [experiencia, setExperiencia] = useState("");
  const [idiomas, setIdiomas] = useState("");
  const [escolaridad, setEscolaridad] = useState("");
  const [habilidades, setHabilidades] = useState("");

  const [cvGuardado, setCvGuardado] = useState({
    nombre: "",
    direccion: "",
    email: "",
    resumen: "",
    experiencia: "",
    idiomas: "",
    escolaridad: "",
    habilidades: "",
  });

  const [mostrarCV, setMostrarCV] = useState(false);
  const [mensaje, setMensaje] = useState("");

  function guardarCambios() {
    setCvGuardado({
      nombre: nombre,
      direccion: direccion,
      email: email,
      resumen: resumen,
      experiencia: experiencia,
      idiomas: idiomas,
      escolaridad: escolaridad,
      habilidades: habilidades,
    });

    setMostrarCV(true);
    setMensaje("✅ CV guardado correctamente");
    
    // Limpiar el mensaje después de 3 segundos
    setTimeout(() => setMensaje(""), 3000);
  }

  return (
    <main style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Crear CV</h1>

      {mensaje && (
        <div style={{
          backgroundColor: "#d4edda",
          color: "#155724",
          padding: "12px",
          borderRadius: "4px",
          marginBottom: "20px",
          border: "1px solid #c3e6cb"
        }}>
          {mensaje}
        </div>
      )}

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Nombre:</label>
        <input
          type="text"
          value={nombre}
          onChange={(evento) => setNombre(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Dirección:</label>
        <input
          type="text"
          value={direccion}
          onChange={(evento) => setDireccion(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Email:</label>
        <input
          type="email"
          value={email}
          onChange={(evento) => setEmail(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Resumen:</label>
        <textarea
          value={resumen}
          onChange={(evento) => setResumen(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
            minHeight: "100px",
            fontFamily: "Arial, sans-serif"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Experiencia:</label>
        <textarea
          value={experiencia}
          onChange={(evento) => setExperiencia(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
            minHeight: "100px",
            fontFamily: "Arial, sans-serif"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Idiomas:</label>
        <input
          type="text"
          value={idiomas}
          onChange={(evento) => setIdiomas(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Escolaridad:</label>
        <textarea
          value={escolaridad}
          onChange={(evento) => setEscolaridad(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
            minHeight: "100px",
            fontFamily: "Arial, sans-serif"
          }}
        />
      </div>

      <div style={{ marginBottom: "16px" }}>
        <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold" }}>Habilidades:</label>
        <textarea
          value={habilidades}
          onChange={(evento) => setHabilidades(evento.target.value)}
          style={{
            width: "100%",
            padding: "8px",
            borderRadius: "4px",
            border: "1px solid #ccc",
            boxSizing: "border-box",
            minHeight: "100px",
            fontFamily: "Arial, sans-serif"
          }}
        />
      </div>

      <button
        type="button"
        onClick={guardarCambios}
        style={{
          padding: "12px 24px",
          backgroundColor: "#007bff",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "bold"
        }}
      >
        Guardar cambios
      </button>

      {mostrarCV && (
        <section style={{
          marginTop: "40px",
          paddingTop: "40px",
          borderTop: "2px solid #ddd"
        }}>
          <h1 style={{ marginBottom: "20px" }}>Mi CV</h1>

          <h2 style={{ marginBottom: "20px", color: "#333" }}>{cvGuardado.nombre}</h2>

          <p style={{ marginBottom: "12px" }}>
            <strong>Dirección:</strong> {cvGuardado.direccion}
          </p>

          <p style={{ marginBottom: "20px" }}>
            <strong>Email:</strong> {cvGuardado.email}
          </p>

          <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "#333" }}>Resumen</h3>
          <p style={{ marginBottom: "20px", whiteSpace: "pre-wrap" }}>{cvGuardado.resumen}</p>

          <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "#333" }}>Experiencia</h3>
          <p style={{ marginBottom: "20px", whiteSpace: "pre-wrap" }}>{cvGuardado.experiencia}</p>

          <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "#333" }}>Idiomas</h3>
          <p style={{ marginBottom: "20px", whiteSpace: "pre-wrap" }}>{cvGuardado.idiomas}</p>

          <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "#333" }}>Escolaridad</h3>
          <p style={{ marginBottom: "20px", whiteSpace: "pre-wrap" }}>{cvGuardado.escolaridad}</p>

          <h3 style={{ marginTop: "20px", marginBottom: "10px", color: "#333" }}>Habilidades</h3>
          <p style={{ marginBottom: "20px", whiteSpace: "pre-wrap" }}>{cvGuardado.habilidades}</p>
        </section>
      )}
    </main>
  );
}