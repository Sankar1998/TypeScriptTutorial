// Tuple in Typescript

//  Example 1: Tuple with 2 values of string , number
let person:[string,number] = ["John", 101];
console.log(person[0]);
console.log(person[1]);
console.log(person);

// Example 2:  Tuple with multiple values
let user:[number,string,boolean,number,string]=[10,"John",true,101,"Welcome"];
console.log(user);

// For Loop
for(let i=0; i<user.length;i++){
    console.log(user[i]);    
}
 

// Example 3: Tuple Array (Array of Tuples)
let students:[number,string][] = [[101,"John",],[102,"Scott"],[103,"James"]];
for(let values of students){
    console.log(values);
}