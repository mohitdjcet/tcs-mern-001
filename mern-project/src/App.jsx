//Controlled Forms
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [email, setEmail] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Name:", name);
//     console.log("Email:", email);
//   };
//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter Name"
//       />
//       <br />
//       <br />
//       <input
//         type="email"
//         value={email}
//         onChange={(e) => setEmail(e.target.value)}
//         placeholder="Enter Email"
//       />
//       <br />
//       <br />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default App;

//UnControlled Forms - useRef
// import { useRef } from "react";

// function App(){
// const inputRef = useRef(null);

// const handleSubmit = (e) =>{
//   e.preventDefault();
//   console.log("Name : ", inputRef.current.value);
// }
// return(
//   <form onSubmit={handleSubmit}>
//     <input type="text" ref={inputRef} />
//     <button type="submit">Submit</button>
//   </form>
// )
// }

// export default App;

// import { useRef } from "react";

import { Fragment } from "react";

function App() {
  return (
    // <Fragment>
    //   <h1>Mohit</h1>
    //   <h1>Kumar</h1>
    // </Fragment>
    <>
      {
        ["A","B","C"].map(item =>(
          <Fragment key={item}>
            <h3>{item}</h3>
          </Fragment>
        ))
      }
    </>
  );
}

export default App;
