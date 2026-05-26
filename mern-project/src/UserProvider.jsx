import { useEffect, useState } from "react";
import UserContext from "./UserContext";

function UserProvider({ children }) {
  // const [isLogin, setIsLogin] = useState(false)
  const [users, setUsers] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
      });
  },[]);
  return (
    <UserContext.Provider value={users}>
      {children}
    </UserContext.Provider>
  );
}
export default UserProvider;
