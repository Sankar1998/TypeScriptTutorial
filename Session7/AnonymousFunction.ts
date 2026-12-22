// Anonymous function (Unnamed function / Nameless function)
/* 
    An Anonymous function is a  function that does not have a name. Instead, It is assigned to a variable, which acts as its name.

    syntax:
        let variable =  function(parameters)
        {
            // function body;
        };
        variable(); // calling the function
*/

// Example 1: Anonymous function
let msg = function():string {
    return "Hello Typescript"
}
let message = msg();
console.log(message);


// Example 2: Anonymous function with parameters
let multiple = function(a:number , b:number):number {
    return a*b;
} 
console.log(multiple(10,5));

