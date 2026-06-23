'use client'

import { useState } from "react";

export default function Page() {
 
    function mostrarColor(color: string) {
        console.log(`El color es ${color}`)
    }

    let backColor = "blue";

    const [color, setColor] = useState('blue');

    const chanceColor = (newColor: string) => {
        backColor = newColor;
        setColor(newColor);
        console.log(backColor);
    }



    return (
        <div style={{ height: '100vh', background: color }}>

            <h1> Cambiar el color del fondo {color}</h1>
            <button  onClick={()=> chanceColor("yellow")}>Amarillo</button>
            <br />
            <button onClick={()=> chanceColor("green")}>Verde</button>
            <br />
            <button onClick={()=> chanceColor("Red")}>Rojo</button>
        </div>
    )
}