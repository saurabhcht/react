import { useContext, useState } from "react"
import React  from 'react'
import UserContext from "../context/UserContext"
function Login() {


    const [Username ,setUsername] = useState('');
    const [Password ,setPassword] = useState('');

    const {setUser} = useContext(UserContext)

  const  handleSubmit = (e) => 
    {
        e.preventDefault()
        setUser({Username ,Password})
    }
  return (
    <div className="flex justify-center items-center flex-col border-4 m-50 bg-green-300"><h2 className="bg-amber-700 mt-2 p-2 " >login</h2>
    <input className="bg-amber-400 rounded-sm m-3 p-2 text-white " 
    type="text" 
    value={Username}
    onChange={(e) => setUsername(e.target.value)}
    placeholder="Username" />
   
    <input  className="bg-amber-400 rounded-sm m-3 p-2 text-white"
    type="text" 
    value={Password}
    onChange={(e)=> setPassword(e.target.value)}
    placeholder="Password" />


    <button className="bg-blue-600 p-3 m-3 text-white"  onClick={handleSubmit}>Login</button>
    </div>
  )
}

export default Login