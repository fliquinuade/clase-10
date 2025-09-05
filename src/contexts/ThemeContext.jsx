import { createContext, useState } from "react";

//1. Crear el contexto
export const ThemeContext = createContext();

//2. Crear el proveedor del contexto
export function ThemeProvider({ children }){

    //Vamos a crear un estado theme que vamos compartir en el contexto general
    const [ theme, setTheme ] = useState('light');

    //Funcion que permite cambiar el valor del estado 
    function toggleTheme(){
        setTheme(function(t){
            return t === 'light'? 'dark': 'light';
        })
    }
    //esto es lo que expone el proveedor a los consumidores del contexto
    //por un lado el estado theme y por otro la funcion toggleTheme
    const valueContext = {theme, toggleTheme};
    return (
        <
            ThemeContext.Provider
            value={valueContext}
        >
            { children }
        </ThemeContext.Provider>
    )
}