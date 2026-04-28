// let user = {
//   name:"Mohit",
//   role:"Trainer"
// }
// // let name = user.name;
// // console.log(user.name);

// let {name,role} = user;
// console.log(role);

// let arr = [10,20,30];
// let [,,c] = arr;

// console.log(c);

// console.log(arr[0]);

// Spread Opr(Immutability)(...)
// let arr1 = [1,2];
// let arr2 = arr1;

// arr2.push(3);
// console.log(arr1);

// let arr1 = [1,2];
// let arr2 = [3,4];
// let arr3 = [...arr1,...arr2];
// console.log(arr3);

// let user = [
//   {name:"Amit",age:22},
//   {name:"Mohit",age:23}
// ]

// let updatedUser = [{
//   ...user[0],
//   age:24,
//   number:11
// },
// {
//   ...user[1],
//   age:25,
//   number:113
// }]

// console.log(updatedUser,user);

//Rest Opr(...)
// function add(...nums){
//   //sum of all the numbers dont use reduce method
//   let sum = 0;
//   for(let i=0;i<nums.length;i++){
//     sum += nums[i];
//   }
//   return sum;
// }
// console.log(add(1,2,3,4)); //10

//Async JS
//Callback
//Old way
// function fetchData(callback){
//   setTimeout(()=>{
//     callback("Data Loaded")
//   },2000);
// }
// fetchData((data)=>{
//   console.log(data);
// })
//Morden Way
// function fetchData() {
//   return new Promise((resolve, reject) => {
//     //Reject is used to handle error
//     setTimeout(() => {
//       resolve("Data Loaded");
//     }, 2000);
//   });
// }
// fetchData()
//   .then((res) => console.log(res))
//   .catch((err) => console.log(err));
