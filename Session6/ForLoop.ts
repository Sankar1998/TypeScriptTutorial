// For Loop -- A for loop is typically used when the number of iteration is known beforehand

/* Syntax
for(initialization; condition; inc/dec)
{
    // statemens;
}
*/

// Example 1: Print 1.... 10 numbers
console.log("Print 1.... 10 numbers");
for (let i = 1; i<=10; i++) {
    console.log(i);
}

// Example 2: Print Even number 1.... 10
console.log("Print even numbers 1.... 10 ");
for(let i=1; i<=10; i++){
    if(i%2==0){
        console.log(i);
    }
} 