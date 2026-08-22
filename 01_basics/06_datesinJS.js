let myDate = new Date();
console.log(myDate);
console.log(myDate.toString());
console.log(myDate.toDateString());
console.log(myDate.toLocaleDateString());

console.log(typeof myDate);   //object

let myCreatedDate = new Date(2026, 7, 21);
console.log(myCreatedDate);
console.log(myCreatedDate.toDateString());

let myCreatedDate1 = new Date("08-21-2026");
console.log(myCreatedDate1.toDateString());
console.log(myCreatedDate1.toLocaleString());




