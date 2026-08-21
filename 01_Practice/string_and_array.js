const name1 = "khushi";
console.log(name1.length);

// Convert a string to uppercase without changing the original variable.

const upname = name1.toUpperCase();
console.log(`original : ${name1}`);
console.log(`uppercase : ${upname}`);

// Convert a string to lowercase.
const str = 'NOVA';
console.log(str.toLowerCase());
console.log('PLAY'.toLowerCase());

// Access the first and last character of a string.
console.log(str[0]);
console.log(str[str.length-1]);

// Check whether a string contains the word JavaScript.
console.log(str.includes('JavaScript'));

// Reverse a string using a loop.
const str1 = "hello my world";
let reversedstr ="";
for(let i = str1.length-1 ; i >=0; i--){
    reversedstr += str1[i];
}
console.log(reversedstr);

// Count the number of vowels and consonants in a string.
let vowel_count =0;
let consonants_count =0;
const v_str = "aeiou";
for(let i =0 ; i< str1.length ; i++){
    if(v_str.includes(str1[i])){
        vowel_count +=1;
    }
    else{
        consonants_count +=1;
    }
}
console.log(`vowel_count : ${vowel_count}`);
console.log(`consonants_count : ${consonants_count}`);

//  Remove all spaces from a string.


// Replace every occurrence of a particular character with another character. 
const str2 = "hello";
console.log(str2.replaceAll('l', 'o'));    // heooo

// Compress a string using character counts, e.g. aaabbc → a3b2c1.

const str_1 = "aaabbc";
let ComString ="";
let count_a = 1;
for(let i =1 ; i < str_1.length ; i++ ){
    if(str_1[i] != str_1[i-1]){
        ComString += str_1[i-1] ;
        ComString += count_a ;
        count_a =1;
    }
    else{
        count_a += 1;
    }
} 
ComString += str_1[str_1.length-1] ;
ComString += count_a ;

console.log(ComString);
