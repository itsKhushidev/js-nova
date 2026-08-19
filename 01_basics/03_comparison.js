
console.log(null == 0);           //false
console.log(null > 0);          //false
console.log(null >= 0);          //true

/* comparisons convert null to a number , treatting it as 0
   thats why null >= 0  is true 
   and null > 0 is false  
*/

console.log(undefined == 0);           //false
console.log(undefined > 0);          //false
console.log(undefined >= 0);          //false

console.log(null == undefined);  // true
console.log(null === undefined); // false


// '==' operator below all output are true
    console.log(21 == 21);
    console.log(21 == '21');
    console.log('food is love'=='food is love');
    console.log(true == 1);
    console.log(false == 0);
    console.log(null == undefined);

    // '==' operator below all output are false
   console.log(21 == 32);
   console.log(21 == '32');
   console.log(true == 0);
   console.log(null == false);

   // '===' operator below all output are true
    console.log('hello world' === 'hello world');
    console.log(true === true);
    console.log(5 === 5);

    // '===' operator below all output are false
    console.log(true === 1);
    console.log(true === 'true');
    console.log(5 === '5');


/* study the table from
   https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness
*/