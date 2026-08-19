const accountId = 12345
let accountEmail = "khushi@google.com"
var accountPassword = "98765"
accountCity = "Jaipur"
let accountState;

//accountId = 2;        // not allowed Re-declare and Re-assign.....

accountEmail = "khs@google.com"
accountPassword = "468u95"
accountCity = "Kota"

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])

/* Prefer not to use var
because of issue in block scope and functional scope
*/


/*
  Feature              var                        let                                 const

1 Scope              Function scoped           Block scoped                         Block scoped

2 Re-declare           Yes                          No                                  No

3 Re-assign             Yes                         Yes                                 No 

4 Hoisting       Initialised as undefined      Uninitialised (throws error)     Uninitialised (throws error)

5 Global                Yes                          No                                  No
ObjectProperty    (creates window property)

*/


// var example
var x = 10;
var x = 20;   // Re-declaration allowed
x = 30;       // Re-assignment  allowed
console.log(x); // Output: 30


// let example
let y = 10;
// let y = 20; // Re-declaration NOT allowed
y = 25;       // Re-assignment  allowed
console.log(y); // Output: 25

// const example
const z = 10;
// z = 20;     // Re-assignment NOT allowed
console.log(z); // Output: 10