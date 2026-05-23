// createContext() - Create
// Provider - 
// useContext() - Consume

import { useContext } from "react";
import UserContext from "./UserContext";

function App(){
  const user = useContext(UserContext)

  return <h1> Welcome {user}</h1>
}
export default App;