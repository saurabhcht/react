import { useState , useCallback, useEffect , useRef} from 'react'
import './App.css'

function App() {
  const [length, setLength] = useState(8)
  const [number , setNumber] = useState(false)
  const [character , setCharacter] = useState(false)
  const [Password , setPassword] = useState("")


  // USEREF HOOK

  const passwordRef = useRef(null)


  const passwordGenerator = useCallback(() =>{
    let pass = ""
    let str = 
    "AaBbCcDdEeFfGgHhIiJjKkLlMmNnOoPpQqRrSsTtUuVvWwXxYyZz" 
    
    if (number) {
      str = str + "0123456789"
    }


    if (character) {
      str = str + "!@#$%^&*-"
    }


    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }
     
    setPassword(pass)

  } ,[length , number , character ])

  const copyPasswordToCliboard = useCallback(()=>{
    passwordRef.current?.select();
    // passwordRef.current?.setSelectionRange(0,3);
    window.navigator.clipboard.writeText(Password)
  },[Password])
  
  useEffect(()=>{
    passwordGenerator()
  },[length, number, character, passwordGenerator])

  return (
    <>
      <div className='w-full max-w-md mx-auto shadow-md  rounded-lg px-4 py-4 my-8 text-center  text-orange-500'
      style={{background : "grey"}}> 
      <h1 className='text-white text-center mb-3'> Password Generator </h1>
        <div className='flex shadow rounded-lg overflow-hidden mb-4 bg-white '
        >
          <input 
          type="text" 
          value={Password}
          className='outline-none w-full py-1 px-3 '
          placeholder='Password'
          readOnly
          ref={passwordRef}
          />

          <button 
          onClick={copyPasswordToCliboard}
          className=' outline-none bg-blue-700 text-white px-3 py-0.5 shrink-0'>Copy</button>
        </div>
<div className='flex text-sm gap-x-2'>
  <div className='flex items-center gap-x-1'>
    <input type="range"
    min={6}
    max={100}
    value={length}
    className='cursor-pointer'
    onChange={ (e) =>{setLength(e.target.value)}}
    />
    <label>Length : {length}</label>
  </div>
  <div className='flex items-center gap-x-1'>
    <input type="checkbox" 
    defaultChecked={number}
    id='numberinput'
    onChange={()=>{
      setNumber((prev)=>!prev)
    }}
    />
    <label>Number</label>
  </div>

  <div className='flex items-center gap-x-1'>
    <input type="checkbox" 
    defaultChecked={character}
    id='characterinput'
    onChange={()=>{
      setCharacter((prev)=>!prev)
    }}
    />
    <label>Characters </label>
  </div>
</div>
</div>

      
    </>
  )
}

export default App
