// console.log("Task-1");
// console.log("Task-2");
// console.log("Task-3");
// console.log("Task-1");

// setTimeout(() => {
//     console.log("Task-2");
// }, 0);

// console.log("Task-3");

// console.log("Task Start");

// function greet(name, callback) {
//   console.log("Hello "+ name);
//   callback();
// }

// function sayGoodbye() {
//   console.log("Goodbye!");
// }
// console.log("Task End");

// greet("Alice", sayGoodbye);

//Call back hell Problem

// function loginUser(callback){
//   setTimeout(()=>{
//     console.log("Profile LoggedIn");
//     callback()
//   },1000)
// }
// function getProfile(callback){
//   setTimeout(()=>{
//     console.log("Profile Loaded");
//     callback()
//   },1000)
// }
// function getPost(callback){
//   setTimeout(()=>{
//     console.log("Post Read");
//     callback()
//   },1000)
// }

// loginUser(()=>{
//   getProfile(()=>{
//     getPost(()=>{
//       console.log("All Task Done");
//     })
//   })
// })

//Promise - Pending/Resolved/Reject

// let promise = new Promise((resolve, reject) => {
//   let success = false;

//   if (success) {
//     resolve("Task Completed ✅");
//   } else {
//     reject("Task Failed ❌");
//   }
// });

// promise
//   .then((result) => {
//     console.log(result);
//   })
//   .catch((error) => {
//     console.log(error);
//   });

//Promise Chaining
// function loginUser(){
//   return Promise.resolve("Profile LoggedIn")
// }
// function getProfile(){
//   return Promise.resolve("Profile Loaded")
// }
// function getPost(){
//   return Promise.resolve("Post Read")
// }

// loginUser()
//   .then((result)=>{
//     console.log(result);
//     return getProfile()
//   })
//   .then((result)=>{
//     console.log(result);
//     return getPost()
//   })
//   .then((result)=>{
//     console.log(result);
//   })

//Async-Await
// async function greet(){
//   return "Hello World"
// }
// greet().then((result)=>{
//   console.log(result);
// })

// function fetchData() {
//   return new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve("Data fetched successfully!");
//     }, 1000);
//   });
// }

// async function displayData() {
//   const data = await fetch("https://jsonplaceholder.typicode.com/posts");
//   const jsonData = await data.json();
//   console.log(jsonData);
// }
// displayData();


async function displayData() {
   try {
    const data = await fetch("https://jsonplace.typicode.com/posts");
    const jsonData = await data.json();
    console.log(jsonData);
  } catch(error){
    console.log("Ye error hai: ", error.message);
  }
}
displayData();