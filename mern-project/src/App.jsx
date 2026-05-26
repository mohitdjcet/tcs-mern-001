// createContext() - Create
// Provider -
// useContext() - Consume

import { useContext } from "react";
import UserContext from "./UserContext";
import Navbar from "./Navbar";

function App() {
  const users = useContext(UserContext)
  // const { isLogin, setIsLogin } = useContext(UserContext);

  // console.log(isLogin, setIsLogin);

  return (
    <>
      {/* <button onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? "Logout" : "Login"}
      </button> */}
      {
        users === null ? <p>Loading...</p> : users.map((user)=>(
          <div key={user.id}>
            <h2>{user.name}</h2>
            <p>{user.email}</p>
          </div>
        ))
      }
      <Navbar />
    </>
  );
}
export default App;
