import { useTheme } from "../hooks/useTheme";

export function ButtonToggleTheme(){

    const { theme, toggleTheme } = useTheme()

    return (
        <button 
            className="px-3 py-2 border rounded cursor-pointer bg-amber-600 text-white"
            onClick={toggleTheme}
        >
            Tema: {theme}
        </button>
    )

}