import { HelloBox } from './components/HelloBox'
import './App.css'
import { useTheme } from './hooks/useTheme'
import { ButtonToggleTheme } from './components/ButtonToggleTheme';

function App() {
  //Llamo al custom Hook useTheme para extraer el contexto theme
  const { theme } = useTheme();
  
  console.log('El tema es:',theme);

  const classTheme = theme==='dark'?'bg-slate-900 text-white':'bg-white text-black';

  return (
    <main className={`min-h-screen  ${classTheme}`}>
      <div className='max-w-md mx-auto p-6'>
        <h1 className='text-2xl'>Practica con useRef</h1>
        <HelloBox />      
      </div>
      <ButtonToggleTheme></ButtonToggleTheme>
    </main>
  )
}

export default App
