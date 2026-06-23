"use client";

import Image from "next/image";

export default function Home() {

  let name: string = "Daniel";
  const title: string = "Lista de alumnos";

  const frutialumnos: string[] = [
    "Sandrei",
    "Guadayaba",
    "PizzaSteve",
    "Papayoki",     
    "Jicalieta"
  ];

  const mostrarFrutas = () => {
    console.log("Hola desde consola");
  };

  return (
    <div>
      <main>
        <h1>{title}</h1>

        Hola 8C te saluda {name}

        <br />

        <button onClick={mostrarFrutas}>
          Mostrar
        </button>

        <ul>
          {frutialumnos.map((fruta, index) => (
            <li key={index}>{fruta}</li>
          ))}
        </ul>

      </main>
    </div>
  );
}