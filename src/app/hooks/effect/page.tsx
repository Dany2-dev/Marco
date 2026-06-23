'use client'

import { count } from "console"
import { useEffect, useState } from "react"

export default function Page() {
    const [count, setCount] = useState<number>(0);

    useEffect(() => {
        console.log("Se ejecuta en cada render");
    });

    useEffect(() => {
        setTimeout(() => {
            console.log("Hello fromo API");
        }, 2000)
    }, []);

    useEffect(() => {
        console.log('Variante de effect');
        document.title = `Contador: ${count}`;
    }, [count]);

    return (
        <div>
            <p>Hola</p>
            <button onClick={() => setCount(count + 1)}>
                Incrementar
            </button>
        </div>
    )



}