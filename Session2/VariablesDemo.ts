// Variable -- Variables is a container which can hold/store some data
// var, let, const

// var studentName = "Sankar";
// let studentAge = 22;

// console.log(studentName);
// console.log(studentAge);

/*
// 1. Scope -- Accessible Area (Functional Scope & Block Scope(let const)

// Example 1 : var - Functional scope
function varScope(){
    if(true){
        var msg = "Hello World";
        // console.log(msg);        // Working
    }
    console.log(msg);           // Working
}
varScope();


// Example 2 - let & const (Block Scope)  -- Only access within the block
function blockScope(){
    if(true){
        let msgLet = "Hello let";
        const msgConst = "Hello Const";

        console.log(msgLet);            // Both are working inside the block
        console.log(msgLet);
    }

     // console.log(msgLet);            // Cannot access let and const outside the block
    // console.log(msgLet);
}
blockScope()
*/

/*
// 2. Declaration / Value Assignment
//  Example 1 : Var - Can be declared without initialization
var x;
console.log(x);
x = 10;
console.log(x);

//  Example 1 : let - Can be declared without initialization
let y;
console.log(y);
y = 20;
console.log(y);

// Example 3 - const must be initialized at the time of declartion
// const z; // incorrect
const z = 30;   // correct syntax
console.log(z);
*/

/*
// 3. Re-declaration
// Example 1 : Var allows re-declartion
var city = "Chennai";
var city = "Salem";
console.log(city);

// Example 2 : let and const not allowed re-declartion
let age = 25;
let age = 30;
console.log(age);

const country ="India";
const country = "USA"
*/

/*
// 3. Re-initialization or Re-assignment
// Example 1 : Var allows Re-initialization
var city = "Chennai";
city = "Salem";
console.log(city);

// Example 2 : let allows Re-initialization
let age = 25;
age = 30;
console.log(age);

// Example 2 : Const not allows Re-initialization
const country ="India";
country = "USA"   // Error
*/