//props ->Parent to child -- Read-Only(Immutability)
//State ->Private Data(Comp) -- Changable(Mutable) -- Re-render(State Change)

import { useState } from "react";

function App() {
  // const [state,setState] = useState(initialvalue)
  const [count,setCount] = useState(0);
  const [text,setText] = useState("My name")

  // const handleClick = () =>{
  //   setCount(count + 1)
  // }
  return (
    <div>
      <h1>Count: {count}</h1>
      <button onClick={()=> setCount(count+1)}>+</button>
      <button onClick={()=> setCount(count-1)}>-</button>
      <button onClick={()=> setCount(0)}>Reset</button>
      {/* <p>{count+1}</p> */}

      <input type="text" onChange={(e)=> setText(e.target.value)} />
      <h2>You Typed: {text}</h2>
    </div>
  );
}
export default App;
