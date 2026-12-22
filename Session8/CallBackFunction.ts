// Callback Function -> A function passed as an argument to another function and executed later

// Example: 1  
function greet(name:string, callback:(message:string)=>void)
{
    console.log(name);
    callback("Hello")
}

function showMessage(messge:string){
    console.log(messge);
}

greet("John", showMessage);


// Example 2:

function sum(a:number, b:number, callback:(result:number)=>void)
{
    let result = a+b;
    callback(result);
}

function displayResult(result:number){
    console.log(result);    
}

sum(5,15,displayResult);
