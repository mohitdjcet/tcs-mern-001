// let arr = [1,2,3,4];
// arr.push(4);
// console.log(arr);
// arr.pop();
// arr.shift();
// arr.unshift(0);
// let newArr = arr.slice(1,3);
// arr.splice(1,2,"X","Y")
// // console.log(newArr); // [2,3]
// console.log(arr); 

// let a = [1,2];
// let b = [3,4];

// let c = a.concat(b);
// let d = [...a,...b]

// let user = [
//   {id:1},
//   {id:2}
// ]
// console.log(user.find(u => u.id === 2)) // object
// console.log(user.findIndex(u => u.id === 2)) // Index

// let arr = [1,2,3,4];
// arr.includes(3); //True
// console.log(arr.indexOf(5));


// let nums = [10,2,5];
// // console.log(nums.sort((a,b)=> a-b));
// console.log(nums.reverse())

// console.log(["hello" , "Mohit"].join(" "));
// console.log("hello Mohit".split(" "));

let nums = [1,2,4,2];
console.log(nums.every(n => n>3)); // False
console.log(nums.some(n => n>3)); //True