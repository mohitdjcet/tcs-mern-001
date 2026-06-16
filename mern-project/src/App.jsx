import { useReducer, useState } from "react";
import { todoReducer,intialState } from "./reducer/todoReducer";

export default function App(){
  const [ text ,setText] = useState("");
  const [todos, dispatch] = useReducer(todoReducer, intialState);

  return (
    <div>
      <input value={text} onChange={e=> setText(e.target.value)} />
      <button onClick={()=>{
        dispatch({type:"ADD", payload: text})
        setText("")
      }}>ADD</button>
      <ul>
        {todos.map((t,i)=>(
          <li key={i}>
            {t}
            <button onClick={()=> dispatch({type:"DELETE", payload:i})}>X</button>
          </li>
        ))}
      </ul>
    </div>
  )
}