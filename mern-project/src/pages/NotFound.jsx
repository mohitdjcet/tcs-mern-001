import { Link } from "react-router";

function NotFound(){
    return(
        <>
        <h1>404 - Page Not Found</h1>
        <p>Sorry, Ye page exist nhi krta</p>
        <Link to="/">Go to Home</Link>
        </>
    )
}
export default NotFound