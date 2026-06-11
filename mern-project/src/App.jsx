import { Link, Outlet } from "react-router";

function App(){
  return(
    <div>
        <nav style={{display:"flex",gap:"12px"}}>
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/users/1">Users 1</Link>
          <Link to="/users/2">Users 2</Link>
          <Link to="/users/3">Users 3</Link>
          <Link to="/login">Login</Link>
        </nav>
 
        <hr />

        <Outlet />
    </div>
  )
}
export default App