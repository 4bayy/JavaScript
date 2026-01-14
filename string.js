console.log("String");

// var str= "Hello";

//reverse string using reduce
const reversStr = str.split('').reverse().join();

function reverseStr(str){

    let result= ""
    for (let i = str.length - 1; i >= 0 ; i--){
        
        if (str[i] != " "){
        result = result + str[i];
        }
        
    }
    return result
}
// console.log(reverseStr("he llo"))


//Count vowels in a string

//  const str ="javascript";
const vowels = str.match(/[aeiou]/gi).length;

// console.log(vowels) 



// Check if a string is a palindrome

//  const str = "madam";
// const pallindrome = str == str.split('').reverse().join('');
// console.log(pallindrome)

// FInd the occurence of each character in a string

// const str = "programming";
// const charCount ={};

// const occurence = str.split('').reduce((acc, char)=>{
//     if (charCount[char]){
//         charCount[char]++;
//     }else{
//         charCount[char] =1;
//     }
//     return charCount;
// });
// const str = "banana";
// const  char ='a';

// const occurence =(str,char)=> str.split(char).length-1
// console.log(occurence(str,char));


// Capitalize the first letter of each word

// const str = "hello world";

// const capitalize =(str)=>{
//   return  str
//   .split(' ')
//   .map((word)=>{
//     return  word.charAt(0).toUpperCase() + word.slice(1)
//   }).join(' ')
// }
    
// console.log(capitalize("hello of  the "));


// const capitalize = (str) => {
//   return str
//     .split(' ') // split into words
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1)) // capitalize first letter
//     .join(' '); // join back into a sentence
// };

// console.log(capitalize("hello world from chatgpt"));

// Remove duplicate characters  new Set()

// const removeduplicates = (str) => {
//     return [...new Set(str)].join('')
// }

// console.log(removeduplicates("programming"));

// Find the first non-repeated character

// str ="swiss"

// const firstNonRepeatedChar = (str) => str.split('').find((char)=> str.indexOf(char) === str.lastIndexOf(char));

// console.log(firstNonRepeatedChar(str))

// COUNT THE NUMBER OF WORDS IN A STRING

 const str = "Hello world from ChatGPT";

 const countWords= (str)=> str.tri

