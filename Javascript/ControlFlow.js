// // What is Control  Flow ? :
// //  it means that we have to control the code  in way that when we want to  execute  those  part of code that 
// //  when some specific condition is true or fall 
// // example : we want ot execute the part of code when the user  logged in  and  execute some part of  the of the code 
// // when user is logged out 
// // we have to define the flow of the code on specific conditions 

// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // 1.  IF Statement :  if(condition) { scope / block scope } :
// // when the condition is true then the scope of code is execute 

// // example :   
// if(2==2){
//     console.log("Condition is true ");   
// }

// const IsUserLoggedIn = true 
// if(IsUserLoggedIn){
//     console.log("User Logged IN");
// }

// Another syntax without  parenthesis 

// if(2==2) console.log("Hello its true");



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // IF-Else Statement : If(condition) { } else { }
// // execute the the first scope if condition i true  if  false then  execute second  scope 

// // comparison operators  for condition checking  are :  > ,< , <= ,>= , && , || , !== , ===  , == ,!=
// const Temperature = 20
// if(Temperature < 50){
//     console.log("Temperature is less than 50 ");
// }
// else if(Temperature > 50){
//     console.log("Temperature is higher than 50");
// } else console.log("temperature is equal to 50");



// if (2  == "2") {    // it is true because the double equal not check the type 
//     console.log("Executed");
// } 
// if(2 === "2"){  // it is false
//     console.log("Executed ");    
// }else console.log("Not Executed");


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// let weeks = "Sunday" 
// switch (weeks) {
//     case "Wednesday":
//         console.log("Wednesday");
//         break;
//     case "Sunday":
//         console.log("Sunday");
//         break;
//     case "friday":
//         console.log("friday");
//         break;
//     case "Monday":
//         console.log("Monday");
//         break;

//     default:
//         console.log("error"); 
//         break;
// }



