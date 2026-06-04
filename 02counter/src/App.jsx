// import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useState , useEffect } from 'react'

function App() {

  
  // const Statetutorial = () =>{


    let [myword , setnewword] = useState("Saurabh");
    // console.log(myword)

      const onchange = (event) =>{
       const newval =  event.target.value;
       setnewword(newval)
      }


    return(
      <div>
          <h1>{myword}</h1>
          <input type="text" value={myword} placeholder='Type your name here' onChange={onchange} />
      </div>
    )
  // }

//  let [counter, setcounter] = useState(15)

//   // let counter = 15;

//   const addValue = () =>{
//     // console.log("Value has been added ", Math.random(1+100))
//     if(counter < 20 ){
//       setcounter(counter+1);

//     }
 
//     // console.log("Cliked",Math.random());
//     console.log("Cliked",counter);

//     // setcounter(counter)
//   }


//     const removevalue = () =>{
//       if(counter > 0){
        
//         setcounter(counter-1);
//       }
//       console.log("The Value is decrease now here",counter);

    
//     }
  
//   return (
//     <>
      
//         {/* <h1>Counter is creating</h1>
//         <h2>Counter value : {counter}</h2>
//         <button onClick={addValue} disabled={counter>=20}>Add Value {counter}</button><br />
//         <button onClick={removevalue} disabled = {counter<= 0  }>Decrease Value {counter}</button>

//         <p>footer : {counter}</p>
//        */}
//     </>
//   )
}

export default App
