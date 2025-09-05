import { useState, useRef, useEffect } from "react"
import { useLocalStorage } from "../hooks/useLocalStorage";

export function HelloBox(){

    //name deja de ser un estado interno de HelloBox
    const [ name , setName ] = useLocalStorage("nombre-2","");

    const inputRef = useRef(null);
    const contadorRef = useRef(0);
    const prevNameRef = useRef("");

    contadorRef.current++
    console.log('HelloBox render: ',contadorRef.current);

    useEffect(() =>{
        //enforcar el input al montar la componente
        inputRef.current.focus();
    },[])

    //Use Effect que cada vez que cambie el name guarde el valor
    useEffect(()=>{
        prevNameRef.current = name;
    },[name])

    function handleSaludo(){
        const value = inputRef.current.value
        console.log('Obteniendo datos del input');
        console.log(value);
        //Guardo el valor en el estado Name
        setName(value);
        inputRef.current.value = '';
        inputRef.current.focus();
    }

    return (
        <section className="space-y-3">
            <div className="flex gap-2">
                <input 
                    ref={inputRef}
                    type="text" 
                    className="border p-2 flex-1"
                />
                <button 
                    className="px-3 py-2 bg-indigo-600 text-white rounded"
                    onClick={handleSaludo}
                >
                    Saludar
                </button>               
            </div>
            { name && <p>Hola, <strong>{name}</strong></p>}
            <p>Valor previo: {prevNameRef.current} </p>
        </section>
    )
}