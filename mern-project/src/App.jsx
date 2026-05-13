// function App(){
//   const handleFocus = () =>{
//     console.log("Input Focused");
//   }
//   const handleBlur = () =>{
//     console.log("Input Blurred");
//   }
//   return(
//     <input type="text" onFocus={handleFocus} onBlur={handleBlur} />
//   )
// }
// export default App;

import { useState } from "react";

function App() {
  const [isLogin, setIsLogin] = useState(false);
  // const isLoggedIn = true;

  // if (isLoggedIn) {
  //   return <h1>Welcome User</h1>;
  // } else {
  //   return <h1>Please Login</h1>;
  // }
  return (
    <div>
      <button onClick={()=>setIsLogin(!isLogin)}>Toggle Login</button>
      <h1>{
        role === "admin"
        ? "Admin Panel"
        : role === "user"
        ? "User Dashboard"
        :"Guest Page"
        }</h1>
    </div>
  );
}
export default App;
