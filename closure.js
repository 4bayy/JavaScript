//CLOSURE

//https://roadsidecoder.hashnode.dev/closures-javascript-interview-questions

// A closure is created when a function remembers and can access variables 
// from its outer scope even after the outer function has finished executing.
// Closures remember variables

//Data is not copied, it’s referenced

//Used for:
//Data privacy
//State management
//Callbacks
//Event handlers
//Memory stays until no reference exists


function outer() {
  let count = 0;

  function inner() {  
    count++;
    console.log(count);
  }

  return inner;
}

const fn = outer();
fn(); // 1
fn(); // 2
fn(); // 3

//2️⃣ Closure with Real-Life Example

function bankAccount() {
  let balance = 1000;

  return {
    deposit(amount) {
      balance += amount;
      console.log(balance);
    },
    withdraw(amount) {
      balance -= amount;
      console.log(balance);
    }
  };
}

const account = bankAccount();
account.deposit(500);  // 1500
account.withdraw(300); // 1200



// PROMISE
//A Promise represents a value that will be available now, later, or never (async operation).

/*

Promise States

Pending → initial state

Fulfilled → operation succeeded

Rejected → operation failed 


*/

//EXAMPLE
const fetchData=()=>{
    return new Promise((resolve)=>{
        setTimeout(()=>{
            resolve("Api Fetched")
        },1000)
    })
}

fetchData().then((result)=>{
    console.log(result);
    console.log("API Fetched Successfully")
}).catch((error)=>{
    console.log(error)
}).finally(()=>{
    console.log("DOne")
})
//Run promises in parallel (Promise.all)

const p1 = Promise.resolve(1);
const p2 = Promise.resolve(2);
const p3 = Promise.resolve(3);

Promise.all([p1, p2, p3]).then(res => console.log(res));

