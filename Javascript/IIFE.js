// Immediately  invoked function Expression  (IIFE) :

// when we have to  execute function immediately we used IIFE . but 
// why we need that  function  that immediately  execute ?
//So,  sometime we write a file that have only database  connection and we 
// want that when our application is start then immediately  our database connection 
// is starting 
// And sometime  we declare variable in global scope and we don't  want when we write function
// but we don't want to pollute the function from the  global variable because we know that 
// the child can  access anything from the parent and .
// those  are the two main reasons  for writing IIFE 

function chai(){
    console.log(`DB Connected`);
}
chai();

// this is the basic function 
// Now we write  IIFE in function for preventing the 
// the  pollution of variable from global variable 

// syntax of IIFE :

// () ()   first parenthesis is for function definition and the other 
// is for invoking or calling 

// example 1 :

( function chai(){ 
    console.log(`DB Connected Two`);  
})();



// Example 2 :

// And for Arrow function

((num1,num2)=>{
    console.log(num1 + num2);
})(5,6);

// we  can also passing  the value in IIFE 


// Named IIFE And UnNamed IIFE : 
// the  IIFE which has no name is called UnNamed IIFE.  example 3 and 2
// the  IIFE which has some  name is called Named IIFE. example 1

// example 3 :
((name)=>{
    console.log(`Hello, ${name}`);
    
})("Sami")

// NOTE ! 
// if i  do not add the semi colon to the  end of the IIFE then it shows us the error to the next function 
// why ? because  at the end of IIFE when we invoke the function using () then il will continuously invoking and it don't know where to stop 
// so we have to end that invoking by putting the semi colon " ; "  after the  () calling  





