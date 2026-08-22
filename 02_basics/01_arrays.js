//shallow copy

const myArray = [1,3,5,true, 'apple'];
console.log(myArray[4]);

myArray.push(6);           //add element at the end
console.log(myArray);

myArray.pop();           //remove element from the end
console.log(myArray);


const arr = new Array(1,2,3,4);
console.log(arr[2]);

console.log(arr);
arr.unshift(9);
console.log(arr);
arr.shift();
console.log(arr);

console.log(arr.includes(8));
console.log(arr.indexOf(0));



const newArr =  arr.join();
console.log(arr);
console.log(newArr);   // 1,2,3,4
console.log(typeof newArr);  //string

//slice and splice
const array1 = [0,1,2,3,4,5];

console.log("A",array1 );
const myn1 = array1.slice(1,3);

console.log(myn1);

console.log("B",array1 );

const myn2 = array1.splice(1,3);
console.log("C",array1 );
console.log(myn2);
