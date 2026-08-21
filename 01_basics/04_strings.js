const name = "Khushi"
const repoCount = 20

console.log(name + repoCount + " Value");

console.log(`Hello my name is ${name} and my repo countis ${repoCount}`);
//we can use methods like this
console.log(`Hello my name is ${name.toUpperCase()} and my repo countis ${repoCount}`);

const gameName = new String('novaplay');
console.log(gameName);
console.log(typeof gameName);   //object

console.log(gameName.length);
console.log(gameName.toUpperCase());    //no change in original
console.log(gameName);    

console.log(gameName[2]);
console.log(gameName.charAt(2));
console.log(gameName.indexOf('p'));

const newString = gameName.substring(0,4);    //-ve index do not work here
console.log(newString);     //nova

const newString1 = gameName.slice(-7,3);
console.log(newString1);      //ov

const newString2 = "    khushi    ";

console.log(newString2);        
console.log(newString2.trim());

const url = "https://www.geeksforgeeks.org/javascript/javascript-strings/"
console.log(url.replace('for', '-'));
console.log(url.includes('sundar'));

const string1 = "i-am-good";
console.log(string1.split('-'));       //[ 'i', 'am', 'good' ]










 
