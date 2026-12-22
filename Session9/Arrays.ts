// Arrays in Typescript

// Approach 1: Using Leteral 
/* 
let names:string[] = [];   // declaration
// Initialization
names[0] = "James";
names[1] = "John";
names[2] = "Scott";
names[3] = "Peter";
console.log(names);
*/

// let names:string[] = ["John","James","Peter","Scott"];
// console.log(names);

// Approach 2: Using Generic Array<T> Type
let empNames:Array<string> = ["John","James","Peter","Scott","Smith"];
let empID:Array<number> = [10,20,30,40,50];
let data:Array<string | number> = [1,"one", 2, "two"];
let mixData:Array<any> = ["Scott",101, "James",null, true]

/*
// Example 1: Iterating over an array using a traditional for loop
console.log("........For Loop ...............");
for(let i=0; i<empNames.length; i++){
    console.log(empNames[i]); 
}

// Example 2: Iterating over an array using a 'for...in' loop (indexes)
console.log("........For in loop ...............");
for(let i in empID){
    console.log(empID[i]);   
}

// Example 3: Iterating over an array using a 'for...of' loop (values)
console.log("........For of loop ...............");
for(let values of mixData){
     console.log(values);
}
 */


// Example 4: Passing an Array to the function
// Search an element in a n array using function
let arr:Array<number> = [10,20,30,40,50];

function search(ele:number , arr:number[]):boolean {
    for(let values of arr){
        if(values == ele){
            return true;
        }
    }
    return false;
}
console.log(search(90,arr));
