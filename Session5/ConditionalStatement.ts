// Conditional Statement (if, else-if, if-else if)

// if condition
let age:number = 19;
if(age>=18){
    console.log("You are eligible for vote");    
}


// if-else condition
let num:number = 13;
if(num%2 == 0){
    console.log(`${num} is a Even Number`);
}else {
    console.log(`${num} is a Odd Number`);
}


// if - else if condition
let mark:number = 84;
if(mark>=90 && mark<=100){
    console.log("Grade A");
}
else if(mark>=75 && mark<90){
    console.log("Grade B");
}
else if(mark>=60 && mark<75){
    console.log("Grade C");    
}
else{
    console.log("Grade D");    
}

// Switch case statement
let day:number = 3;
switch(day){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default: console.log("invalid day");
    
}