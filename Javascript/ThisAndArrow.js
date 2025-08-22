
//  THIS KEYWORD : 

// // const user = {
// //     Name : "Sami",
// //     price : 100,
// //     WelcomeMessage : function (){
// //         console.log(`${this.Name}, Welcome to our website`);    // can't use simply Name for accessing user's name 
// //         console.log(this); 
        
// //         }                                                       // we have to use this keyword for using the current context
// // }

// // user.WelcomeMessage();  // in this context the welcome message if for sami
// // user.Name = "Rana";   // then we change the current context 
// // user.WelcomeMessage(); // Now the welcome message is for the Rana 

// // console.log(this);





// // what is  current  context ? :
// // current context is the object that we are currently working with
// // in the above example, current context is user object
// // so, when we use this keyword, it refers to the current context
// // so, this.Name refers to the Name property of the user object
// // and this.price refers to the price property of the user object

// // So, when use use this keyword outside the object 
// // it refers to the global object (window in browser, global in nodejs)
// // so, this keyword is used to access the properties and methods of the current context
// // and it is used to access the properties and methods of the global object



// // . when we  console.log(this) . inside the welcome method it shows us the current context :
// // {
// //     Name: 'Sami',
// //     price: 100,
// //     WelcomeMessage: [Function: WelcomeMessage]
// //   }



// //  when we console.log(this) outside the welcome method it shows us the  the empty curly bracket {}
// //  because the current context is the global object
// //  and the global object is empty object in the browser and nodejs
// //  so, this keyword refers to the global object

// // and  when i   used keyword to the browser it shows the window object in which
// // there are multiple browser events 



// // why it act/happened differently  :
// // So. in old time there is engine that runs javascript these engine are located in browser and then
// // we create multiple engine for executing javascript the common engine are node,deno etc 

// // So, when the engine is running in browser the  global object is window object that's why it  shows 
// // window object on running on browser and show the empty  curly braces when used  in code editor 



// // function chai(){
// //     console.log(this);    
// // }
// // chai();

// // when we used this keyword inside the  function in node  environment  then it  shows us the many value :
// {/* <ref *1> Object [global] {
//   global: [Circular *1],
//   clearImmediate: [Function: clearImmediate],
//   setImmediate: [Function: setImmediate] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   clearInterval: [Function: clearInterval],
//   clearTimeout: [Function: clearTimeout],
//   setInterval: [Function: setInterval],
//   setTimeout: [Function: setTimeout] {
//     [Symbol(nodejs.util.promisify.custom)]: [Getter]
//   },
//   queueMicrotask: [Function: queueMicrotask],
//   structuredClone: [Function: structuredClone],
//   atob: [Function: atob],
//   btoa: [Function: btoa],
//   performance: [Getter/Setter],
//   fetch: [Function: fetch],
//   navigator: [Getter],
//   crypto: [Getter] */}

// // so  now we agreed that something is  stored in this and we access them 


// // NOTE ! 
// // this keyword is not a function it is a keyword in javascript

// // example: 

// function Hey(){
//       let username = "sami"
//       console.log(this.username); // undefined
// }
// Hey();




// ARROW FUNCTION :
// // arrow function is a function that is defined using arrow syntax
// // arrow function is a shorthand for function expression

// syntax :
// // (argument) => return  { code to be executed } . // when curly braces is used  then return  keyword is compulsory to used 
// // (argument) => ( )  // when used parenthesis  don't need to add return keyword. this technique is mostly used in react

// example :
// // 1.

const add = (val1,val2) => {     // this is the explicit  return means we must have to use return keyword when curly braces is used in function 
    return val1 + val2;
}
console.log(add(1,3)); 


// OR 

const subtract = (val1,val2) => val1 - val2;    // and these are  the implicit return that don't need return keyword
console.log(subtract(1,3)); 

// OR 

const multiple = (val1,val2) => (val1 * val2) ;
console.log(multiple(1,3));

// OR 

// when we want to pass the object we have to used curly braces inside the parenthesis 

const obj = () => ({ name : "sami"});
console.log(obj({name : "sami"}));



// NOTE ! 
// In normal functions, this depends on how the function is called.
//  In arrow functions, this is fixed to the surrounding scope.