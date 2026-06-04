import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
// import Card from 
import Card from "./component/Card"

function App() {
  const [count, setCount] = useState(0);
  let myobject = {
    username : "Saurabh Singh",
    age : 21,
  }

  let newArr = [1,2,3,4,5,6,7,8]

  return (
    <>
     <Card username="Chaiaurcode" btntext="Chai button" />
     {/* <br /> */}
     <Card username="Saurabh singh" btntext="Saurabh button"/>
     
    </>
  );
}

export default App;
