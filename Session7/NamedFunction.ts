// Named Function : A function thst is declared with a name

/* Syntax
function funcationName(parameter):returnType
{
    // block of code
}
funcationName();
*/

/*
// Example 1: Named function with no parameter and no return type
function display():void {
    console.log("Welcome to Typescript");    
}
display();
*/

/*
// Example 2: Named function with parameters and return type
function addNumbers(x:number, y:number):number {
    return(x+y);
}
// console.log(addNumbers(10,30));
let result:number = addNumbers(10,30);
console.log(`Sum of x and y: ${result}`);
*/

/*
// Example 3: Named function with Rest parameters
// Rest paramters don't restict the number of values that you can pass to a function

function addNumbers1(...nums:number[]) {
    let i;
    let sum:number = 0;
    for(i=0; i<nums.length; i++){
        sum += nums[i];
    }
    console.log("Sum of Numbers: ",sum);    
}
addNumbers1(1,9);
addNumbers1(5,9,4,5);
addNumbers1(10,20,15,45,15);;
*/

/*
// Example 4: Named function with Rest parameters - multiple types
function findElements(...elements:(number | string)[]):number {
    return elements.length;
}
console.log(findElements(4,"Hi", 3, 1, "Hello"));
console.log(findElements(4,3,1,22,9,8,6,4));
console.log(findElements("Ram","Rajesh","Abi","Anbu"));
*/

/*
// Example 5: Named function with Optional parameters (? - If use quetion mark , that param not mandatory while calling function)
function displayDetails(id:number, name:string, emailId?:string):void {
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


// Example 6: Named function with default parameter
function calculateDiscount(price:number, rate:number=0.50):void{
    let discount:number = price * rate;
    console.log("Discount Amout: ", discount);
}
calculateDiscount(1000,0.30);
calculateDiscount(1500);