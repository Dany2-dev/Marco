'use client'

import { useEffect, useState } from "react"

export default function Page(){

    const [inputValue, setInputValue ]= useState('');
    const [confirmedName, setconfirmedName] = useState('');

    const confirmed = () => {
        setconfirmedName(inputValue);
        setInputValue('');
    }

     return(

        <div>
            <input  
                placeholder="Pon Tu Nombre"
                style={{background: 'grey'}}
                value={inputValue}
                onChange={(e)=> setInputValue(e.target.value)}
            />
            <br />
            <button style={{background:'white', color: 'black'}} onClick={confirmed}>
                confirmar
            </button>
            <br />
            <label>{confirmedName}</label>
        </div>

    )
}

