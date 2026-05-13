import { useState } from "react";

//Event Handling
{/* <button onclick="sayHello()">Click</button> */}

function App(){
  const [text,setText] = useState("")
  // const handleClick =(event)=>{
  //   console.log(event);
  //   // alert("Button Click")
  // }
  // const showMessage = (name) =>{
  //   alert(`Hello ${name}`)
  // }
  const handleChange = (e) =>{
    console.log(e.target.value);
    setText(e.target.value)
  }
  return(
    // <button onClick={handleClick}>Click me</button>
    <div>
    <input 
     type="text"
     value={text}
     onChange={handleChange}
     placeholder="Type here"
    />
    <h2>You Type: {text}</h2>
    </div>
  )
}
export default App;