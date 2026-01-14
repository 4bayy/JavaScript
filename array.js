// Find duplicates in an array
const array = [1, 2, 3, 2, 2, 4, 4];

function findDuplicates() {
  const seen = new Set();
  const duplicates = new Set();

  array.forEach(item => {
    if (seen.has(item)) {
      duplicates.add(item);
    } else {
      seen.add(item);
    }
  });
  console.log("Non duplicate array:", [...seen]);
  console.log("Duplicated elements:", [...duplicates]);
}

// findDuplicates();

// Reverse array
function reverseArray(arr) {
  return arr.reverse();
}

// String reverse
const string = "abhay";
function reverseString(str) {
  return str.split('').reverse().join('');
}

// # Sum of the array using reduce
const numbers = [10, 20, 30, 40];
const sum = numbers.reduce((prev, current) => prev + current);

//  # Flatten array
const nested = [[1, 2], [3, 4], [5]];
const flat = nested.reduce((prev, next) => prev.concat(next), []);

// # Count occurrence
const fruits = ['apple', 'banana', 'apple', 'orange', 'banana', 'apple'];
const count = {};
for (let i = 0; i < fruits.length; i++) {
  const fruit = fruits[i];
  if (count[fruit]) {
    count[fruit]++;
  } else {
    count[fruit] = 1;
  }
}

//  # Second largest value
const arr = [10, 22, 33, 44, 55];
const sorted = arr.sort((a, b) => a - b);

// # Max and Min value
const max = arr.reduce((prev, current) => (prev > current ? prev : current));
const min = arr.reduce((prev, current) => (prev < current ? prev : current));

//  # Delete first largest value

const arr2 = [10, 22, 33, 44, 55];
const maxVal = Math.max(...arr2);
const index = arr2.indexOf(maxVal);
if (index > -1) {
  arr2.splice(index, 1);
}

// # Filter and Find
const users = [
  { id: 1, name: "Alice", age: 20 },
  { id: 2, name: "Bob", age: 25 },
  { id: 3, name: "Charlie", age: 25 }
];
const aged25 = users.filter(user => user.age === 25);

const userWithAge25 = users.find(user => user.age === 25);

// #  Map vs ForEach
const nums = [1, 2, 3, 4, 5];
const mapArr = nums.map(num => num + 2);

const forEachArr = [];
nums.forEach(num => {
  forEachArr.push(num + 2);
});

//  # SECOND LARGEST NUMBER
//  const input = [12,34,5,66,77,100,10000];

 const inputSet  = new Set();

function secLargestNumber(arr){
  const uniqueArray = Array.from(new Set(arr));

  uniqueArray.sort((a,b)=> a-b);

  if (uniqueArray.length >= 2 ){
     return uniqueArray[uniqueArray.length -2];
  }
  return uniqueArray
}
// console.log(secLargestNumber(input));
//⚡️If you want a more efficient version

// arr [10,20,5,50];
// first -1 , 10 , 20 , 
// secn -1, 10

const secLargest =(arr)=>{
  
  let first  = -1
  let second = -1;
  
  for (let i = 0; i < arr.length; i++) {
     if( arr[i] > first){
      second  = first;
      first = arr[i];
     }
     else if ( arr[i] !=first && arr[i] > second){
        second = arr[i];
   } 
  }
  return second;

}

//ROTATE ARRAY BY K  Algo
// const inputArr = [10, 20, 30, 40];
// let k = 3

function rotateArray(arr, k) {
  const len = arr.length;
  const rotatedArr = [];
  k = k % len; // handle overflow


  // Step 1: take the last k elements (in reverse order)
  for (let i = len - 1; i >= len - k; i--) {
    rotatedArr.push(arr[i]);
  }

  // Step 2: push the remaining elements in order
  for (let i = 0; i < len - k; i++) {
    rotatedArr.push(arr[i]);
  }

   return rotatedArr
}


//  REMOVE DUPLICATES FROM SORRTED ARRAY  ( NO NEW ARRAY  )

//  input [1,1,2,2,2,3,4,5]    ---> 1 , [1,2,3,4,5,]
// const inputarr= [1,1,2,2,2,3,4,5];

function removeDup(arr) {
  const duplicates =  new Set();
  const set = new Set();

  for (let i = 0; i < arr.length; i++) {
    if(set.has(arr[i]))
    {
      duplicates.add(arr[i]);
    }
    else
    {
      set.add(arr[i]);
    }
  }
  // console.log("Duplicated elements", [...duplicates]);
  // console.log("Sorted Array",[...set])
}
// console.log(removeDup(inputarr))

//  REMOVE DUPLICATES FROM SORRTED ARRAY  ( NO NEW ARRAY  )

function removeDup2(arr)
{
  for (let i = 0; i < arr.length; i++) {
    const element = array[i];
  
  }
}

//FLATTERN ARRAY


function flatArray (arr){
    let result =[];
    
    for (i=0 ; i< arr.length ; i++){
        
        if (Array.isArray(arr[i])) {
           let inner  = flatArray(arr[i]);
           
           for (j=0 ; j< inner.length; j++){
               result.push(inner[j]);
           }
        }else{
            result.push(arr[i]);
        }
    }
    
    
    return result
}

// console.log(flatArray([1, [2, [3, 4]]])); [1,2,3,4]



//ANARGAM 

const str1 = "listen";
const str2= "silent";

function anargam( a, b){
    
    if ( a.length != b.length){
        return false ;
    }
    
    const count ={};
    for ( let char of a){
        count[char] = (count[char] || 0) +1;
    }
    
    //  second array 
    for (let ch of b){
       if (!count[ch]){
           return false;
       }
       count[ch]--;
      
    }
    return count;
    
}

console.log(anargam(str1, str2));


// PRIME , FACTORIAL