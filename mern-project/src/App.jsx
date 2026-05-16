import { useState } from "react";

function App() {
  // const fruits = ["Apple","Mango","Banana"];
  const students = [
    { id: 1, name: "Mohit" },
    { id: 2, name: "Nitin" },
    { id: 3, name: "Aman" },
  ];
  const [data, setData] = useState([]);

  return (
    <ul>
      {/* {
        data && data.map( student => (
          <li key={student.id} >{student.name}</li>
        ))
      } */}
      {data.length === 0 ? (
        <h2>...Loading</h2>
      ) : (
        data.map((student) => <li key={student.id}>{student.name}</li>)
      )}
    </ul>
  );
}
export default App;
