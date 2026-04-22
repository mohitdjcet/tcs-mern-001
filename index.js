// // let,var,const

// // const a = 10;
// // a = 30;

// // console.log(a)

// //Data Type:
// //Primitive: String,Number,boolean,null,undefine
// //Non primitive: Array/Object/Function

// let city= null;
// console.log(city);

// let skills = ["html","css","js"]
// let student = {
//     name:"Mohit",
//     age:20
// }

// let a = 10;
// let b = 3;

// console.log(a+b)

// console.log(10 === "10") //value + type
// console.log(typeof("10"));

let marks = 45;
if (marks >= 40) {
  console.log("Pass");
} else {
  console.log("Fail");
}

let role = "admin";

switch (role) {
  case "admin":
    console.log("Full Access");
    break;
  case "user":
    console.log("Limited Access");
    break;
  default:
    console.log("No Access"); 
}


let num = 7;

if(num%2 === 0){
    console.log("Even");
} else {
    console.log("Odd");
}