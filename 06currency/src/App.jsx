import { useState } from 'react'
import './App.css'
import usecurrencyinfo from './hooks/usecurrencyinfo'
function App() {
  const [count, setCount] = useState(0)

  return (
    <>

    
     <h1 className='m-4 p-4 text-3xl text-amber-600 bg-blue-200 text-center px-5 py-4'
     >Currency application</h1>
    </>
  )
}

export default App
