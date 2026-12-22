// Javascript is dynamically typed programming programming languag
// Example: Javascript
/* 
let age = 30;
age = "Thirty";
console.log(age);   // Working in Javascript 
*/


// Typescript is a statically typed programming language
/*
let age = 30;                  // number
age = "Thirty";             // Compile time error
console.log(age); 
*/



// Primitive DataTypes
/*
// 1. Number
let age:number = 25;
let price:number = 34.66;
let bigNo = 36525923238832;

console.log("Age: "+age);
console.log("Price: "+price);
console.log("Big Number: "+bigNo);

// 2. String [SingleQuote{''}, DoubleQuote(""), Backtick(``)]
let firstName:string = "Sankar";
let lastName:string = 'Selvaraj';

let greetings:string = `Hello ${firstName} ${lastName}`;

console.log("Greetings: "+greetings)

// 3. Boolean (true / false)
let isStudent:boolean = true;
*/

/*
// 4. Any type (Typescript loses benefits)
let value:any = "Hello";
console.log(typeof(value));

value = 100;
console.log(typeof(value));

value = true;
console.log(typeof(value));

console.log(value);
*/

/*
// 5. Union Type
let id:number | string | boolean | null;
id = 100;           // number
console.log(typeof(id));

id = true;          // boolean
console.log(typeof(id));

id = "ABN23233";    // string
console.log(typeof(id));

console.log(id);
*/

// 6. Void -- User for funcations, that didn't return anything
// Example 1
function show():void{
    console.log("Welcome");   
}
show();

// Example 2
function sum(x:number, y:number):number{
    return x+y;
}
let result:number = sum(15,20);
console.log("Sum of x and y : "+result);


