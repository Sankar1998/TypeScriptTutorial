// BreakAndContinue.ts
 
// Example for "break"
/*
for(let i=1; i<=10; i++){
    console.log(i);
    if(i==5)    {
        break;
    }
} */

    /*
// Example for "Continue"
for(let j=1; j<=10; j++){
        if(j==5)    {
        continue;
    }
    console.log(j);
} */

// Example : skip 3, 5, 7 in for loop
for(let i=1; i<=10; i++){
        if(i==3 || i==5 || i==7)    {
        continue;
    }
    console.log(i);
}