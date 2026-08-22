const numArr =[1,2,3,4,5];
const sqrArr =[49,36,25,81];

// numArr.push(sqrArr);
// console.log(numArr);

// const newArray = numArr.concat(sqrArr);
// console.log(newArray);

//spread operator

const all_num = [...numArr, ...sqrArr];
console.log(all_num);

//flat

const another_arr = [1,2,3,[4,5],7,[2,9,[8,5]]];
console.log(another_arr);

const flat_another_arr = another_arr.flat(Infinity);
console.log(flat_another_arr);

//isArray

console.log(Array.isArray("khushi"));  //flase

//convert into array
console.log(Array.from("khushi"));
console.log(Array.from({name:"khushi"}));    //[]    intresting+++++++++++++++++

let s1 = 100;
let s2 = 200;
let s3 = 300;

console.log(Array.of(s1,s2,s3));