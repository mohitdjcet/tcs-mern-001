import { useParams } from "react-router"

function Users(){
    const {userID}= useParams()
    console.log(userID);
    return(
        <h1>Users Page: {userID}</h1>
    )
}
export default Users