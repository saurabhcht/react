import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    <div>
      
      <div className="w-full h-screen duration-200"
      style={{backgroundColor : color }}>

        <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
      <div className='flex flex-wrap justify-center shadow-xl bg-white gap-3 px-3 py-2 rounded-2xl'>
        <button
        className='outline-none px-4 py-1 rounded-full text-amber-50 shadow-2xl'
        style={{backgroundColor : "red"}}
        onClick={() => setColor("red")}
        >Red</button>


        <button
        className='outline-none px-4 py-1 rounded-full text-amber-50 shadow-2xl'
        style={{backgroundColor : "green"}}
                onClick={() => setColor("green")}

        >Green</button>

        <button
        className='outline-none px-4 py-1 rounded-full text-amber-50 shadow-2xl'
        style={{backgroundColor : "blue"}}
                onClick={() => setColor("blue")}

        >Blue</button>

        <button
        className='outline-none px-4 py-1 rounded-full text-amber-50 shadow-2xl'
        style={{backgroundColor : "pink"}}
                onClick={() => setColor("pink")}

        >Pink</button>
      </div>
      </div>
      </div>
      
    </div>
  )
}

export default App
