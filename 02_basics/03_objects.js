//singleton    Object.create

//object literals
const mySym = Symbol("key1")
const jsUser = {
    name : "khushi",
    age: 23,
    // mySym : "mykey1",
    [mySym] : "mykey1",     //to use it as a symbol
    location : "jaipur",
    email : "khushi@gmail.com",
    isLoggedIn : false,
    lastLoginDays : ["monday","saturday"]
}
console.log(jsUser["email"]);  
console.log(jsUser.email);

// console.log(jsUser.mySym);    //mykey1  but its datatype is not symbol
// console.log(typeof jsUser.mySym);

console.log(jsUser[mySym]);
//to use it as a symbol use [mySym] in object and to acess it use jsUser[mySym] no need to take it as string ["mySym"]

jsUser.email = "kh123@gmail.com";  //changing email

//if you want no one can change a values
// Object.freez e(jsUser);

jsUser.email = "nova123@gmail.com";
console.log(jsUser);

//add function
jsUser.greeting = function(){
    console.log("hello js user");
}

jsUser.greetingTwo = function(){
    console.log(`hello js user,${this.name}`);

}

console.log(jsUser.greeting());
console.log(jsUser.greetingTwo());



