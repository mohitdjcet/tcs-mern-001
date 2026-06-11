import { useNavigate } from "react-router"
function Login(){
    const navigate = useNavigate()

    const handleLogin = () =>{
        navigate("/users/1")
    }
    return(
        <>
        <h1>Login Page</h1>
        <button onClick={handleLogin}>Login and Go to User</button>
        </>
    )
}
export default Login