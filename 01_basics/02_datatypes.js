// type conversion

// to number
 
console.log(Number("3.14"));     // 3.14
console.log(parseInt("10.5"));   // 10 (returns integer)
console.log(parseFloat("10.5")); // 10.5 (returns float)

console.log(typeof Number("98"));    //number

console.log(Number("34hl"));     // NaN (Not a Number)
console.log(Number("hello"));    // NaN (Not a Number)
console.log(Number(null));       //0
console.log(Number(undefined));   //Nan
console.log(Number(""));         //0


/*  "33" => 33
    "33ab"=> NaN
    true=>1 
    false => 0
    null =>0
    undefined => Nan
 */

console.log("to boolean--------");

console.log(Boolean(1));           //true
console.log(Boolean(12));          // true
console.log(Boolean(""));         // false (empty string)
console.log(Boolean("hello"));    // true


 


/* link to study
   https://mimo.org/glossary/javascript/type-conversion

   for  Type Conversion & Coercion

   https://medium.com/@mila.mirovic98/javascript-fundamentals-type-conversion-coercion-8bbba10c9925
*/ 

/* Primitive are call by value...... changes are madeto the copy not the original...

   7 Types: String, Number, Boolean, null, undefined, Symbol, BigInt

   Reference Type (Non Primitive)

   Array, Objects, Functions

*/


/*
Value            dataType        Result of typeof         Notes

"Hello"          String              "string"             Standard text.
42               Number              "number"             Standard numbers.
10n              BigInt              "bigint"             Suffixed with n.
true             Boolean             "boolean"            Logic flags.
undefined        Undefined           "undefined"          Default unassigned state.
null             Null                "object"             Quirk: Known language bug in JS; it is still a primitive.
                 Symbol
{} or []      Object / Array         "object"             Arrays are sub-types of objects.

*/

