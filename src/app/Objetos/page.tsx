type Fruta = {
    id: number;
    nombre: string;
    color: string;
    dulce: boolean;
}



export default function Page() {
    //lista de objetos//

    const frutialumnos: Fruta[]= [
        {
            id:1,
            nombre: "Sandrei",
            color: "Verde",
            dulce: true
        },
        {
            id:2,
            nombre: "Guadayama",
            color: "Amarillo",
            dulce: false
        },
        {
            id:3,
            nombre: "Papayoki",
            color: "naranja",
            dulce: true
        }

    ]

    return (
        <div>
            {frutialumnos.map((Fruta) => (
                <div>
                    <h2>{Fruta.nombre}</h2>
                    <p>Color: {Fruta.color}</p>
                    <p>
                        Es dulce.?
                        {
                            Fruta.dulce ? "Si" : "No" //Ternario con if rapido 
                        }
                    </p>

                    <br />

                </div>
            ))
            }
        </div>
    );
}