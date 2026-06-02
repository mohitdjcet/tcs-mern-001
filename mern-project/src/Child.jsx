import React from "react";

const Child = React.memo(({onClick})=>{
    console.log("Child Rendred");
    return(
       <button onClick={onClick}>Click me</button>
    )
});
export default Child