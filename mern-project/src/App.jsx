import Layout from "./Layout";
import "./App.css";
import Button from "./Button";

function App() {
  const isActive = false;
  return (
    <>
      {/* <Layout>
        <h1>Home Page</h1>
        <p>This is home page</p>
      </Layout> */}
      {/* style="color:red; font-size:20px" */}
      <h2 className="title">Hello React</h2>
      <h1 style={{color: isActive ? "green":"red"}}>Hello</h1>
      <Button />
      </>
  );
}
export default App;
