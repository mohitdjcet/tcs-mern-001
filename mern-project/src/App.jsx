//React Memoization

// import { useState, useMemo } from "react";

// function App(){
//   const [count,setCount] = useState(0);
//   const [num,setNum]= useState(45);

//   // function expensiveValue(num){
//   //   console.log("Cal..");
//   //   return num*num
//   // }

//   // const result = expensiveValue(45)
//   const result = useMemo(()=>{
//     console.log("Cal...");
//     return num*num;
//   },[num])

//   return(
//     <div>
//       <h2>Result: {result}</h2>
//       <button onClick={()=> setNum(num+1)}>Change Num</button>
//       <button onClick={()=> setCount(count+1)}>Re-Render {count}</button>
//     </div>
//   )
// }
// export default App;


import { useState,useCallback } from "react";
import Child from "./Child";

function App(){
  const [count,setCount] = useState(0);

  const handleClick = useCallback(()=>{
    console.log("Clicked");
  },[])

  return(
    <div>
      <h1 className="text-4xl font-bold underline text-green-300">Mohit</h1>
      <button onClick={()=> setCount(count+1)}>Count {count}</button>
      <Child onClick={handleClick} />
    </div>
  )
}
export default App