// import {Link, Outlet} from 'react-router'

// export default function App(){
//   return(
//     <div>
//       <nav style={{display:"flex",gap:"12px"}}>
//         <Link to= '/'>Home</Link>
//         <Link to= '/dashboard'>Dashboard</Link>
//         <Link to= '/settings'>Settings</Link>
//       </nav>
//       <hr />
//       <Outlet />
//     </div>
//   )
// }

import { useReducer } from "react";

const initialState = { count:0 }

function reducer(state,action){
  switch(action.type){
    case "INCREMENT":
      return {count: state.count +1}
    case "DECREMENT":
      return { count: state.count -1 }
    case "RESET":
      return initialState
    default:
      return state
  }
}

export default function App(){
  const [state, dispatch] = useReducer(reducer,initialState)

  return (
    <div>
      <h2>Counter : {state.count}</h2>
      <button onClick={()=>dispatch({type:"INCREMENT"})}>+</button>
      <button onClick={()=>dispatch({type:"DECREMENT"})}>-</button>
      <button onClick={()=>dispatch({type:"RESET"})}>Reset</button>
    </div>
  )
}