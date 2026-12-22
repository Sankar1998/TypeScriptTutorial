// Array Methods
let num:number[] = [1,2,3,4,5];
let fruites:string[] = ["apple","banana","orange","mango"];

/*
// length - Attribute (Not a method)
console.log("Size of snum array",num.length);
console.log("Size of fruites array",fruites.length);
*/
 
// 1. Push() -> Adds single/ multiple elements to the end of an array
num.push(6,7,8);
console.log("After push num Array:",num);

// 2. Pop() - Remove the last element from an array
let lastEle = fruites.pop();
console.log("After pop(): ", fruites);
console.log("Removed pop() Element: ", lastEle);

// 3. shift()  -> Removes the first element from an array
let firstEle = num.shift();
console.log("After shift() :",num);
console.log("Removed First element: ", firstEle);

// 4. unshift() --> Adds single/multiple elements to the begininig of an array
fruites.unshift("grapes","kiwi");
console.log("After unshift(): ",fruites);

// 5. Concat() --> Combine two or more arrays
let combinedArray = num.concat([8,9],[10]);
console.log("Combined num Array: ",combinedArray);

let veg:string[] = ["potato","brinjal","cabbage"];
let combinedArray1 = fruites.concat(veg);
console.log(combinedArray1);

// 6. slice() -> Extract a section of an array
let extractArray = fruites.slice(1, 3);
console.log(extractArray);

// 7. splice() -> Adds/Removes elements from an array (From Everywhere)
// syntax => array.splice(start,deletecount, item1... itemN)
let fruites1:string[] =["kiwi","pear","apple","banana","orange","mango"];

// Example 1
let removedElements = fruites1.splice(1,2);     // Here 1 is starting index , 2 is represents how many elements to be removed
console.log("After splice() removed:",fruites1);        // ["kiwi","banana","orange","mango"];
console.log("Removed Elements:",removedElements);       // ["pear","apple"]

// Example 2:
fruites1.splice(1,0,'pineapple','grapes');
console.log("After splice() added:",fruites1);  //  ["kiwi","pineapple","grapes","banana","orange","mango"];

// Example 3:
fruites1.splice(1,2,'mango','cherry');
console.log("After splice(1,2,'mango','cherry') :",fruites1); //  ["kiwi","mango","cherry","banana","orange","mango"];


// 8. indexOf() -> Find the index of an element. If element not found return -1
// syntax: array.indexOf(SearchElement)  or array.indexOf(SearchElement, Starting index)

// Example 1:
let bananaIndex = fruites1.indexOf('banana')
console.log("Banana Index: ",bananaIndex);

// Example 2:
let papayaIndex = fruites1.indexOf('papaya');
console.log("Banana Index: ",papayaIndex);

// Example 3: Searching elements with starting index
bananaIndex = fruites1.indexOf('banana' , 4)
console.log("Banana Index: ",bananaIndex);
 
// 9. includes() -> Checks if an element exists (true / false)
// syntax => array.includes(searchelement, from index)
// Ex 1:
let kiwiIsExists = fruites1.includes('kiwi');
console.log("kiwi is exists:", kiwiIsExists);


// 10. toString(); --> Convert array to string
let letters:string[] = ['w','e','l','c','o','m','e'];
console.log("Before conver array:", letters);

let str:string = letters.toString();
console.log("After covert array to string:",str);
