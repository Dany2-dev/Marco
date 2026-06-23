'use client'

import { useEffect, useState } from "react"

export default function Page(){

    const [inputValue, setInputValue ]= useState('');

    useEffect(()=>{
            console.log("Esta entrando al effect");
    },[inputValue]);
    
    return(

        <div>
            <input  
                placeholder="Hola"
                style={{background: 'grey'}}
                value={inputValue}
                onChange={(e)=> setInputValue(e.target.value)}
            />
            <br />
            <label>{inputValue}</label>
        </div>

    )
}