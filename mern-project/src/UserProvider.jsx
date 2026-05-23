import UserContext from "./UserContext";

function UserProvider({children}){
    const user = "Mohit Kumar"

    return(
        <UserContext.Provider value={user}>
            {children}
        </UserContext.Provider>
    )
}
export default UserProvider