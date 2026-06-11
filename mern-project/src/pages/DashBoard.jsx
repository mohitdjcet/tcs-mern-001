import { logout } from "../utils/auth"
import { useNavigate } from "react-router"

function DashBoard(){
    const navigate = useNavigate()
    const handleClick =()=>{
        logout()
        navigate("/")
    }
    return(
        <>
        <h1>DashBoard Page</h1>
        <button onClick={handleClick}>Logout</button>
        </>
    )
}
export default DashBoard