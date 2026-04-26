// //Array
// // let marks = [10,20,30,91]
// // console.log(marks[1]);
// // console.log(marks.length);

// //Object
// let student = {
//     name:"Rahul",
//     age:22,
//     course:true
// }

// // console.log(student.name);
// // console.log(student["name"]);

// //Array of Object-BE
// [
//     {
//         "id":1,
//         "name":"Amit",
//         "age":21
//     }
// ]

// let users = [
//     {
//         name:"Amit",
//         age:21
//     },
//     {
//         name:"Gaurav",
//         age:25
//     }
// ]

// console.log(users[1].name);

// let company = {
//     name:"MohitDecodes",
//     employes:[
//         {
//             name:"Mohit",
//             salary:5000
//         }
//     ]
// }
// console.log(company.employes[0].name);

//Map()

// let nums = [1,2,3,4];

// let dubled = nums.map(n => n*2);
// console.log(dubled);

//Filter()

let user = [
  { name: "A", age: 16 },
  { name: "B", age: 22 },
];
let adult = user.filter((user) => user.age >= 18);

console.log(adult);

//Reduce()
// Array.reduce((accumulatore,currValue)=>{
//     return updatedAcc
// },InitialValue)

let nums = [10, 20, 30];

let total = nums.reduce((sum, n) => {
  return sum + n;
}, 0);

console.log(total);

// step-1: 0 , acc=0, n =10 return 10
// step-2: 10 , acc=10, n =20 return 30
// step-1: 30 , acc=30, n =30 return 60

let cart = [
    {item:"a",price:100},
    {item:"b",price:200},
    {item:"c",price:500}
]

let totalPrice = cart.reduce((sum,n)=>{
    return sum + n.price
},0)

console.log(totalPrice);
