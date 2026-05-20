// import React from 'react'

// const { useEffect } = require("react");

// class App extends React.Component{
//   state = {count:0}
//   componentDidMount(){
//     console.log("Comp Mounted"); 
//   }
//   componentDidUpdate(){
//     console.log("Comp DidUpdate"); 
//   }
//   componentWillUnmount(){
//     console.log("Comp Removed"); 
//   } 
//   render(){
//     return(
//       <button onClick={()=> this.setState({count: this.state.count +1})}>Count {this.state.count}</button>
//     )
//   }
// }
// export default App;

// useEffect(()=>{
//   console.log("Comp Mount,Comp Update");
//   return ()=>{
//     clearInterval(timer)
//   }
// },[count])


import { useEffect, useState } from "react";

function App(){
  const [count,setCount]= useState(0);

  useEffect(()=>{
    console.log("Comp Mounting");
  },[])

  useEffect(()=>{
    console.log("Comp Update:", count);
  },[count])

  useEffect(()=>{
    const timer = setInterval(()=>{
      console.log("Running");
    },1000)
    return ()=>{
      clearInterval(timer)
    }
  },[])
  return(
    <>
    <h1>React App</h1>
    <button onClick={()=> setCount(count+1)}>Count {count}</button>
    </>
  )
}
export default App;