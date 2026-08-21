const score = 400;
// console.log(score);

const balance = new Number(100);
// console.log(balance);

// console.log(balance.toString().length);
// console.log(balance.toFixed(2));
// console.log(balance.toFixed(1));

const othernum = 123.89;
// console.log(othernum.toPrecision(3));

const hundreds = 1000000;
// console.log(hundreds.toLocaleString());     //to make no. representation easy

// console.log(hundreds.toLocaleString('en-IN'));  //indean standard

// console.log(Number.MIN_VALUE);

//++++++++++++++++++ math ++++++++++++++++++++++++++++++++

// console.log(Math.abs(-4));
// console.log(Math.round(4.3));
// console.log(Math.ceil(4.2));
// console.log(Math.floor(4.9));
// console.log(Math.min(4 , 3, 6 , 2, 5));


console.log(Math.random());      //0 to 1  
console.log(Math.random()*10);    //can be 0.0233  so even after *10 it get 0

//therefore use +1

console.log((Math.random()*10) + 1);
console.log(Math.floor((Math.random()*10)) + 1);

const min = 10;
const max = 20;

console.log(Math.floor(Math.random()*(max-min+1)) + min);











