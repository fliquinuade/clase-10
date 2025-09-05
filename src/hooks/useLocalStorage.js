import { useState, useEffect } from "react";

export function useLocalStorage(key,initialValue){

    function getValorInicialStorage(){
        const valorStorage = localStorage.getItem(key);
        return valorStorage ? JSON.parse(valorStorage) : initialValue;
    }

    const [ valor, setValor ] = useState(getValorInicialStorage)

    useEffect(()=>{
        localStorage.setItem(key, JSON.stringify(valor));
    },[key,valor])

    //Devolviendo de mi custom el estado y su funcion que la cambia
    //Para que otras componentes la puedan utilizar
    return [ valor, setValor ]
}