
console.log(typeof NaN);       //number***********

console.log(typeof "hello");   //string
console.log(typeof 100);       //number
console.log(typeof true);      //boolean
console.log(typeof undefined);  //undefined
console.log(typeof null);       //object--------

let x = 10n;
console.log(typeof x);        //bigint---------  

let y;
console.log(typeof y);        //undefined--------

let z= null;
console.log(typeof z);        //object--------


console.log(typeof "100");    //string
console.log(typeof []);       //object--------
console.log(typeof {});       //object--------
console.log(typeof function(){});    //function-------


let a = 100;
let b = "100";
console.log(a==b);        //true
console.log(a===b);       //false---------


//  How can you check whether a value is actually an array?
console.log("is actually an array? ")

let arr = [10,20,30,40,50];
console.log(Array.isArray(arr));       //true

let obj = { name: "Khushi" };
console.log(Array.isArray(obj));       //false   it is an object

console.log(Array.isArray([]));       //true
console.log(Array.isArray({}));       //false


// Type Conversion-----------------------------------------------------------

console.log(Number("100"));          //100
console.log(Number("Hello"));        // NaN
console.log(Number("10abc"));        //NaN  
console.log(parseInt("100px"));      //100"I found 100 at the beginning. I'll take that."

//parseInt() reads the string from the beginning 
// and keeps reading while it finds valid integer digits.

console.log(Number("100px"));        //NaN


console.log(String(100));            //100  
console.log(typeof String(100));     // string

console.log(String(true));           //true
console.log(typeof String(true));    //string

console.log(String(null));          //null
console.log(typeof String(null));   //string 

console.log(Boolean(0));           //false
console.log(Boolean(1));           //true
console.log(Boolean(""));          //false
console.log(Boolean("Hello"));     //true
console.log(Boolean("false"));     //true---------

console.log(Number(""));            //0
console.log(Number(" "));           //0
console.log(Number(null));          //0
console.log(Number(undefined));     //NaN

Boolean([]);   // true
Boolean({});   // true

// Tricky Type Coercion----------------------------------------------------------

console.log("5" + 2);      //52
console.log("5" - 2);      //3
console.log("5" * 2);      //10 -------
console.log("5" / 2);      //2.5

console.log(10 + "20" + 30);      //102030
console.log("10" + 20 + 30);      //102030
console.log(10 + 20 + "30");      //3030-------------
console.log(10 - "5");           //5

console.log(true + true);       //2
console.log(true + false);      //1

console.log(null + 5);          //0+5 = 5 ---------
console.log(undefined + 5);     // NaN+5 = NaN ---------

console.log([] + []);     // ""                         "" + "" = ""      An empty array becomes an empty string   

console.log([] + {});     // "[object Object]"          "" + "[object Object]" = "[object Object]" 

console.log({} + []);     // "[object Object]"          "[object Object]" + "" =  "[object Object]"

/*  
object — a data type
object is the general type/category of values that are non-primitive.

Object — a built-in JavaScript constructor
Object with a capital O is a built-in function/constructor provided by JavaScript.
 */

console.log(typeof Object);     //function

console.log("10" == 10);     //true
console.log("10" === 10);    //false

console.log(null == undefined);   //true*******************************************
console.log(null === undefined);  //false

console.log(false == 0);      //true
console.log(false === 0);     //false

console.log("" == 0);         //true
console.log("" === 0);        //false

console.log(typeof NaN);       //number
console.log(NaN == NaN);      //false*********************************
console.log(NaN === NaN);      //false********************************

console.log(Object.is(NaN, NaN));     //true*****************

console.log(Object.is(0, -0));  //false
console.log(0 === -0);          //true

let a1 = {}; 
let b1 = {}; 
console.log(a1 == b1);    //false
console.log(a1 === b1);   //false

let a2 = []; 
let b2 = a2; 
console.log(a2 === b2);     //true

let a3 = [1, 2]; 
let b3 = [1, 2]; 
console.log(a3 === b3);   //false

console.log([] == false);   //ture     0 == 0     [ ]-> "" -> 0   == false -> 0

console.log(typeof typeof 100);   //string       typrof "number"

console.log(1 + true);     //2
console.log(1 + false);    //1
console.log("5" + true);   //5true
console.log("5" - true);   //4

console.log(null == 0);   //false*************  null does not get converted to 0

// null == undefined → true
//null == anything else → false

console.log(null >= 0);   //true
console.log(null > 0);    // false

console.log([] == 0);     //true
// console.log([] === 0);    //false

console.log([1] == 1);             //true      "1" == 1  ---->  1==1
console.log([1, 2] == "1,2");      //true      "1,2" == "1,2"

console.log({} == {});        //false

let x1 = Symbol("id"); 
let y1 = Symbol("id"); 
console.log(x1 === y1);      //false

/*
const aa = 10n; 
const bb = 5; 
console.log(aa + bb);   TypeError: Cannot mix BigInt and other types, use explicit conversions
*/

console.log( typeof null, typeof undefined, typeof NaN, typeof [], typeof {}, typeof function(){} );

//           object          undefined       number       object   object       function