import useFetch from "./useFetch";

function App(){
  const users = useFetch("https://fakestoreapi.com/products")
  return(
    <div>
      <h2>User Data</h2>
      {
        users.map(user => (
          <p key={user.id}>{user.description}</p>
        ))
      }
    </div>
  )
}
export default App;