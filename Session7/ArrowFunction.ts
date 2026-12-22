// Arrow Function / Lambda Function
/* 
    Lambda refers to anonymous function in programming
    Lambda functions are a concise mechanism to represent anonymous functions
    These functions are also called as Arrow functions.

    There are 3 parts to a lambda function.
    1. Parameters - A function may optionally have parameters.
    2. The fat arrow notation/lambda notation (=>) - It is also called as the "goes to operator"
    3. Statements - Represent the functions instruction set

    syntax:
    let variable = (parameters) =>
    {
        // block of code
    }
    variable();
*/

// Example 1: Arrow Function with no parameters and no return type

let greet = ():void =>
{
    console.log("Hello Typescript");    
}
greet();

/*
// Example 2: Arrow Function with parameters and return type
let add = (a:number, b:number):number =>
{
    return a+b;
}
console.log(add(10,15));


// Example 3: Arrow Function with Implicit Return
let addition = (a:number, b:number):number => a+b;
console.log(addition(50,25));

let multiply = (a:number, b:number):number => a*b;
console.log(multiply(5,5));
*/


/*
// Example 4: Arrow function with Optional parameters (? - If use quetion mark , that param not mandatory while calling function)
let displayDetails = (id:number, name:string, emailId?:string):void => {
    console.log("ID: ",id);
    console.log("Name: ",name);
    // console.log("Email ID: ",emailId);

    // if no need to print undefined details using these conditon
    if(emailId != undefined){
        console.log("Email ID: ",emailId);
    }
}
displayDetails(101, "James", "james@gmail.com");
displayDetails(102, "Scott");
*/

/*
// Example 5: Arrow function with default parameter
var calculate = (price:number, rate:number=0.50):void =>
{
    let discount:number = price * rate;
    console.log("Discount Amout: ", discount);
}
calculate(1000,0.30);
calculate(1500);
*/


// Example 3: Arrow function with Rest parameters
// Rest paramters don't restict the number of values that you can pass to a function
var addNumbers = (...nums:number[]) => {
    let i;
    let sum:number = 0;
    for(i=0; i<nums.length; i++){
        sum += nums[i];
    }
    console.log("Sum of Numbers: ",sum);    
}
addNumbers(1,9);
addNumbers(5,9,4,5);
addNumbers(10,20,15,45,15);