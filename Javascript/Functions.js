

// // what is  FUNCTIONS ? :
// // A function is a block of code that can be executed multiple times from different parts of a program
// // it is a way to group a set of statements together to perform a specific task
// // functions can take arguments and return values
// // functions can be reused throughout a program
// // functions can be passed as arguments to other functions
// // functions can be returned from other functions
// // functions can be stored in data structures such as arrays and objects

// // its a block of code that we stored in package and we can access that package anywhere
// // in the program 


// //  NOTE ! 
// //  parameter vs arguments :
// //  parameter : is the variable that is declared in the function definition
// //  arguments : is the actual value that is passed to the function when it is called



// // example 1 :

// function greet(name) {
//     console.log(`hello ${name}`);
// }
// greet('Sami'); // outputs : hello john


// // example 2 : 

// function sum(num1,num2) { 
//     return num1 + num2;
// }
// console.log(sum(5,6)); // outputs : 11`


// // OR  


// function sum1(num1,num2) { 
//     console.log( num1 + num2);
    
// }
// let result = sum1(1,3);
// console.log("result :",result);   // undefined
// // because we didn't return any value from the function
// // so the function will return undefined by default
// // if we want to return a value from the function we should use the return keyword
// // and we should assign the returned value to a variable like this : let result = sum1(


// // NOTE !
// // Console.log VS  return :
// // console.log() is used to print the output in the console
// // return is used to return a value from the function
// // if we use return in the function it will stop the execution of the function and return the value
// // if we use console.log() in the function it will print the output in the console and the
// // function will continue to execute until it reaches the end of the function



// // example :


// function userLoggedIn(userName){
//     if(!userName){
//         console.log("Enter userName");
//         return
//     }
//     return(` ${userName} Just Logged In`);
// }
// console.log(userLoggedIn("Sami"));

// // in this case i add condition to check is the username is present 
// // if the username is not present it will print "Enter userName" in the console
// // and the function will stop the execution and return undefined
// // if the username is present it will return the string "Sami Just Logged In" and print




// // SO, In shopping Cart design there is a situation im which we don't know 
// // how many items will be added to the cart
// // so we can't define the function with a fixed number of parameters
// // so we can use the rest parameter to define the function with a variable number of parameters
// // the rest parameter is denoted by the three dots (...)


// // example :

// function calculateCartPrices(...ItemPrices){
//     return ItemPrices 
// }
// console.log(calculateCartPrices(100,242,5054,20.2000,229,500,22)); 


// // example :

// // handle object

// let user = {
//     name:"Sami",
//     price : 200
// }
// function handleObject(obj){
//     console.log(`UserName is ${obj.name} and the price is ${obj.price}` );
// }
// handleObject(user);


// // example write function that returned the second value of array

// const myNewArray = [100,200,300,400]
// function returnSecondValue(getArray){
//     return getArray[1];
// }
// // console.log(returnSecondValue(myNewArray));
// // OR we can directly pass the value
// console.log(returnSecondValue([122,300,1,101,1,]));


