// ** Functions **
// function add(a,b){
//     let sum = a+b;
//     return sum;
// }

// let result1 = add(10,20);
// let result2 = add(5,4);

// console.log(result1);
// console.log(result2);

// const muliply = (a,b) => a*b;
// console.log(muliply(2,3));

//**Scope**

// let company = "Mohit Decodes"

// function showCompany(){
//     let company = "Mohit Decodes"
//     console.log(company);
// }
// showCompany()
// console.log(company);

// if(true){
//     var rr = "RR"
//     let role = "Admin";
//     const access = "Full";

//     console.log(role,access);
// }
// console.log(rr);

// **Hoisting**
// welcome()
// function welcome(){
//     console.log("Welcome JS");
// }

// a = 10;
// console.log(a);
// var a;

// var a;
// console.log(a);
// a = 10;

// console.log(b);
// var b =20; //Undefine

// const b; //TDZ(Temporal dead zone)
// console.log(b);
// b =20;

//** Closure- Fuction apne parent funtion ke varible ko yaad rakta hai even after parent funtion excution

// function outer(){
//     let count = 0; //1 //2

//     function inner(){
//         count++;
//         console.log(count);
//     }
//     return inner;
// }

// const counter = outer();


// counter(); // 1
// counter(); // 2
// counter();
// counter();

function bankAccount(){
    let balance = 1000;

       function deposit(amount){
            balance += amount;
            console.log(balance);
        }
        function withdraw(amount){
            if(amount > balance){
                console.log("Insufficient balance");
            }else{
                balance -= amount;
                console.log(balance);
            }
        }
      return {
        deposit
      };
}

const mohit = bankAccount();
const rohit = bankAccount();
mohit.deposit(500);
mohit.deposit(100);
mohit.deposit(50);
rohit.deposit(500);
rohit.deposit(500);
rohit.deposit(500);