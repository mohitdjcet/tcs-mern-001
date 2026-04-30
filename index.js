// let skill = ["HTML","CSS","JS"]

// let student = {
//   name:"Mohit",
//   age:20
// }
// console.log(student);

// let a = 10;
// let b = "10";

// console.log(typeof b);

// let marks = 45;

// if(marks >= 40){
//   console.log("Pass");
// }else{
//   console.log("Fail");
// }

// let role = "xfdsfs";

// switch(role){
//   case "admin":
//     console.log("Full Access");
//     break;
//   case "user":
//      console.log("Limited Access");
//      break;
//   default:
//     console.log("No Access");
// }

// for(let i = 1; i <=5; i++){
//   console.log(i);
// }

// let i =1;
// while (i <=3){
//   console.log(i);
//   i++
// }

// function add(a,b){
//   let sum = a+b;
//   return sum
// }
// let evenNumberSum = add(10,20);
// let oddNumberSum = add(3,5);

// console.log(evenNumberSum);
// console.log(oddNumberSum);

// const muliply = (a,b)=>{
//   return a*b
// }
// console.log(muliply(3,4));

// const square = n => n*n;
// console.log(square(6));

//Scope
// let company = "Mohit Decodes"

// function showComp(){
//   let company = "Mohit Decodes"
//   console.log(company);
// }
// // console.log(company);
// showComp()

// if(true){
//   let role = "admin"
//   // console.log(role);
// }
//  console.log(role);

//Hoisting
// welcome()
// function welcome(){
//   console.log("Welcome JS");
// }


// console.log(a);
// const a=10;

//Closure
// function outer(){
//   let count = 0;
//   function inner(){
//     count++;
//     console.log(count);
//   }
//   return inner;
// }

// const counter = outer();

// counter(); // 1
// counter(); // 2
// counter(); // 3

// let marks = [70,80,90]
// let student = {
//   name:"Mohit",
//   age:20
// }
// console.log(student.name);

// let users = [
//   {name:"Mohit",age:21},
//   {name:"Rohit",age:25},
//   {name:"Anil",age:26}
// ]
// console.log(users[1].name);

// let company = {
//   name:"Tech",
//   emp:[
//     {name:"Rohit",age:25},
//     {name:"Anil",age:26}
//   ]
// }
// console.log(company.emp[1].name);

//map
// let nums = [1,2,3,4];
// let square = nums.map(n => n*n);
// console.log(square,nums);

// //Filter
// let users = [
//   {name:"Rohit",age:16},
//   {name:"Anil",age:26}
// ]
// let adult = users.filter(user => user.age >= 18)
// console.log(adult);

//Reduce
// let nums = [10,20,30]

// let total = nums.reduce((sum,n)=>{
//   return sum+n;
// },0)
// console.log(total);


// let user = {
//   name:"Mohit",
//   age:20,
//   xyz:[
//     {}
//   ]
// }
// let {name,age} = user;

// console.log(name);

// let arr = [10,20];
// let [a,b] = arr;

// console.log(a);

let oldArr = [1,2]
let newArr = [...oldArr,3,4]
console.log(newArr);

function add(...nums){
  return nums.reduce((a,b)=>a+b)
}
console.log(add(1,2,3,4));
