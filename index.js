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

function loginUser(callback){
  setTimeout(()=>{
    console.log("Profile LoggedIn");
    callback()
  },1000)
}
function getProfile(callback){
  setTimeout(()=>{
    console.log("Profile Loaded");
    callback()
  },1000)
}
function getPost(callback){
  setTimeout(()=>{
    console.log("Post Read");
    callback()
  },1000)
}

loginUser(()=>{
  getProfile(()=>{
    getPost(()=>{
      console.log("All Task Done");
    })
  })
})