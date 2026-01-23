// let cart = ["Apple", "Banana", "Milk", "Eggs", "Bread"];


// function updateCart(cart){
//     cart.push('Butter');
//     let index = cart.indexOf("Milk");
//     if(index !== -1){
//         cart.splice(index, 1);    }
//     return cart;
// }
// let updatedCart = updateCart(cart);
// console.log(updatedCart);



// // OR 

// let cart = ["Apple", "Banana", "Milk", "Eggs", "Bread"];

// function updateCart(cart) {
//     // Copy array (so original cart is safe)
//     let newCart = [...cart, "Butter"];  

//     // Remove Milk
//     let index = newCart.indexOf("Milk");
//     if (index !== -1) {
//         newCart.splice(index, 1);
//     }

//     return newCart;
// }

// let updatedCart = updateCart(cart);
// console.log("Original:", cart);
// console.log("Updated:", updatedCart);



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// let student = {
//     id: 101,
//     name: "Ali Khan",
//     age: 20,
//     subjects: ["Math", "English", "Computer Science"]
//   };

//  function getStudentInfo(student){
//     let id = student.id ;
//     let name = student.name;
//     let age = student.age;
//     let subject = student.subjects.join(', ')



//     return `${name} (ID: ${id}) is ${age} years old and studies ${subject}.`;
//   }
//   console.log(getStudentInfo(student));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// let count = 0 

// let button = document.getElementById("countBtn");
// let result = document.getElementById("result");

// button.addEventListener('click',function(){
//     count++
//     result.innerHTML = `You clicked the button ${count} times`
// })


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// fetching joke 

// let jokeBtn = document.getElementById("jokeBtn");
// let jokePara = document.getElementById("joke");


// jokeBtn.addEventListener('click',function () {
//     fetch('https://official-joke-api.appspot.com/random_joke')
//     .then( res => res.json())
//     .then( data => console.log(data))
//     .then( data => 
//         jokePara.innerHTML = ` ${data.setup} -- ${data.punchline}`
//      )
//      .catch( error => 
//         jokePara.innerHTML = ` OOPs could not fetch the joke`
//      )
// })


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// class student {
//    constructor(name,age,id) {
//       this.name = name ,
//       this.age = age ,
//       this.Id = id
//    }
//    getStudentID(){
//       console.log(this.Id);
//    }
// }


// const std1 = new student("Sami",21,13314)
// console.log(std1.getStudentID());

// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // Write a function countWords(str) that takes a sentence and returns how many words it has.

// let str = "I Love my self"

// function countWords(str){
//    let word = str.split(' ')
//    return word.length
// }

// console.log(countWords(str));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // Without using Math.min() or Math.max(), write a function findMin(arr) that returns the smallest number from an array.

// let arr =  [4,62,20,5,2]

// function findMin(arr){
//    let small = arr.sort()
//    return small[0]
// }

// console.log(findMin(arr));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// Write a program that prints numbers from 1 to 100 but:
// For multiples of 3 → print "Fizz",
// For multiples of 5 → print "Buzz",
// For multiples of both → print "FizzBuzz".

// let  count = 0 ;
//  for(let i = 1 ; i <= 100 ; i++){
//    if(i % 5 === 0 && i % 3 === 0){
//       console.log("FizzBuzz")
//    }else if(i % 5  === 0){
//       console.log("Buzz")
//    } else if( i % 3 === 0 ){
//       console.log("Fizz")
//    } else console.log(i);
   
//  }

// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // Write a function removeDuplicates(arr) that removes duplicate values from an array without using Set().

// let arr =[1, 2, 2, 3, 4, 4, 5]

// function removeDuplicates(arr){
//    let Filtered = []
//    let duplicate = arr.filter( (item,index)=> {
//       if( !Filtered.includes(item)){
//          return  Filtered.push(item)
//       } 
//    } )
//    return duplicate
// }

// console.log(removeDuplicates(arr));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // Write a function capitalizeWords(str) that capitalizes the first letter of every word.



// function capitalizeWords(str){
//    let word = str.split(' ')
//    let capitalizes = word.map( (item) => {
//       return item[0].toUpperCase() + item.slice(1)   //  slice is used to add the rest of character to the word 
//    })
//   return capitalizes.join(' ')
// }

// console.log( capitalizeWords("i love pakistan"));



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// Given an array of numbers, return the sum of all even numbers using reduce(). 

// let arr = [1.2,3,4.5,5,6,7,8,9,0]

// let sum = arr.reduce( (pre , curr)=> {
//    return pre + curr
// })

// console.log(sum);


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // Write a function createCounter() that uses closure to keep a private count variable.
// // It should return an object with two methods:
// // increment() → increases count
// // getCount() → returns current count


// function createCounter(){
//    let count  = 0

//    function increases  () {
//       return count++
//    }

//    function decrement  () {
//       return count++
//    }

//    function getCount  () {
//       return count
//    }
//    return {
//       increases , decrement , getCount
//    }
// }

// let counter = createCounter();

// counter.increases()
// counter.increases()

// console.log(counter.getCount());












// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------












// // Write a function fetchUserData(callback) that simulates fetching data from a server using setTimeout() (2 seconds delay), 
// // and then executes the callback with a user object:

// let user = {
//    name : 'Sami' ,
//    age : 22
// }

// function fetchUserData(callback){
//    setTimeout ( ()=> {
//       const user = { name : 'sami' , age: 22}
//       callback(user)
//    },2000)
// }

// fetchUserData( (user) => console.log(user.name))


// ******************************************************************************


// // Write a function delayedGreeting(name, callback) that waits 3 seconds, 
// // then calls the callback with the message:
// // 👉 "Hello, <name>! Welcome back!"


// function delayedGreeting(name,callback){
//    setTimeout(() =>{
//       const msg = `Hello ${name}`;
//       callback(msg)
//    },3000)
// }
// delayedGreeting("Sami" , (msg)=> console.log(msg))


// ******************************************************************************




// // Write a function fetchTwoUsers(callback) that simulates fetching two user objects from the server:
// // {name: "Ali", age: 25}
// // {name: "Sara", age: 21}


// function fetchTwoUsers(callback){


//    let users = []
//    setTimeout ( ()=> {

//      let   user1 =   { name : "Sami", age : 22}
//        users.push(user1)

//        setTimeout (  ()=> {
//          let  user2 =   {name : "Saad" , age : 23}
//          users.push(user2)
//          callback(users)
//       },1000 )

//    },1000 )
// }


// fetchTwoUsers((users)=> {console.log(users)})



// OR 



// function fetchTwoUsers(callback){


//    let users = []
//    setTimeout ( ()=> {

//      let   user1 =   { name : "Sami", age : 22}
//        users.push(user1)

//    },1000 )

//    setTimeout (  ()=> {

//       let  user2 =   {name : "Saad" , age : 23}
//       users.push(user2)
//       callback(users)
//    },2000 )
// }
// fetchTwoUsers((users)=> {console.log(users)})



// ******************************************************************************


// Convert this logic:
// fetchTwoUsers((users) => console.log(users));


// to something like:
// fetchTwoUsers().then((users) => console.log(users));

// 🧠 Step-by-step explanation
// A Promise represents a value that will be available in the future (after async work finishes).
// Instead of using a callback, we’ll return a new Promise inside the function.

// The Promise will:
// Fetch the first user after 1 second.
// Then fetch the second user after another 1 second.
// Finally resolve with the users array.



// function fetchTwoUsers() {
//    return new Promise((resolve) => {
//      let users = [];
 
//      setTimeout(() => {
//        let user1 = { name: "Sami", age: 22 };
//        users.push(user1);
 
//        setTimeout(() => {
//          let user2 = { name: "Saad", age: 23 };
//          users.push(user2);
 
//          resolve(users); // ✅ Both users ready — send them back
//        }, 1000);
//      }, 1000);
//    });
//  }
 
//  // Use the promise
//  fetchTwoUsers()
//  .then((users) => console.log(users))
 
// ******************************************************************************

/* This function `fetchTwoProducts(callback)` is simulating fetching two products from a server
asynchronously. It fetches the first product after 1 second and the second product after another 1
second. Once both products are fetched, it returns both products together to the provided callback
function. */

// Write a function fetchTwoProducts(callback) that:

// Fetches product 1 after 1 second ("Phone")
// Fetches product 2 after another 1 second ("Tablet")
// Then returns both together to the callback.
// Goal: Learn sequential vs. parallel async logic with nested setTimeouts.


// function fetchTwoProducts(callback){
//    let products = []

//    setTimeout(()=>{
//       const product1  = "Phone"
//       products.push(product1)
      
//       setTimeout( ()=>{
//          const product2 = "Tablet"
//          products.push(product2)
//          callback(products)
//       },1000 )
//    },1000 )
// }

// fetchTwoProducts( (product)=> console.log(product))


// ******************************************************************************



// Requirement:

// Each step runs after a delay using nested callbacks.
// Each step logs a message like:
// "Registering user...", "Logging in...", "Opening dashboard...", "Logging out..."

// 🔁 Flow:
// registerUser(callback) → 1s → log registering → call next callback
// Inside callback → call loginUser(callback) → log login
// Inside → call openDashboard(callback) → log dashboard
// Inside → call logoutUser() → log logout
// Observe how deeply nested this becomes (callback hell).




// function UserActivity(callback){

//    let activity = []

//    setTimeout( ()=>{
//       const userRegistering = `Registering user...`
//       activity.push(userRegistering)
//       setTimeout(()=>{
//          const loginUser = `Logging in..`
//          activity.push(loginUser)
//          setTimeout( ()=>{
//             const openDashboard = `Opening dashboard...`
//             activity.push(openDashboard)
//             setTimeout( ()=>{
//                const logoutUser = `Logging out...`
//                activity.push(loginUser)
//                callback(activity)
//             },1000)
//          },1000)
//       },1000)
//    },1000)
// }

// UserActivity( (currUserActivity) => console.log( "User Activity :" , currUserActivity))


// OR 

// function-based version 

// function UserActivity(callback){
//    let activity = []

//    function registerUser(){
//       setTimeout ( ()=> {
//          const userRegistering = `Registering user...`
//          activity.push(userRegistering)

//          function userLogin(){
//             setTimeout( ()=>{
//                const loginUser = `Logging in..`
//                activity.push(loginUser)

//                function openDashboard(){
//                   setTimeout( ()=>{
//                      const openDashboard = `Opening dashboard...`
//                      activity.push(openDashboard)

//                      function userLogout(){
//                         setTimeout(()=>{
//                            const logoutUser = `Logging out...`
//                            activity.push(logoutUser)

//                            callback(activity) 
//                         },1000)
//                      }
//                      userLogout();
//                   },1000)
//                }
//                openDashboard();
//             },1000)
//          }
//          userLogin();
//       },1000)
//    }
//    registerUser();
// }

// UserActivity((UserActivity)=> console.log(`User Activity ${UserActivity}`))



// OR 


// Using promises  base version 

// now we crete a delay() function that return the promise act as helper function   that can
//  we used  in chaining promises 

// function delay(ms,message){
//    return  new Promise ( (resolve)=> {
//       setTimeout( ()=> resolve(message),ms )
//    } )
// }

// function userActivity(){
//    let activity = []

//    return delay(1000, "Registering user...")
//    .then( (msg1)=>{
//       activity.push(msg1)
//      return delay(1000,"Logging in...")
//    })
//    .then( (msg2)=>{
//       activity.push(msg2)
//      return delay(1000,"Opening dashboard...")
//    })
//    .then( (msg3)=>{
//       activity.push(msg3)
//      return delay(1000,"Logging out...")
//    })
//    .then( (msg4)=>{
//       activity.push(msg4)
//       return activity
//    })
   
// }

// userActivity().then( (userCurrActivity) => console.log(userCurrActivity))



// OR 

//   now  best and cleaned option  : Async/await   with try catch to handle error 


// function delay(ms,message){
//    return  new Promise ( (resolve)=> {
//       setTimeout( ()=> resolve(message),ms )
//    } )
// }

//  async function userActivity(){
//    let activity = []
// try {
//    activity.push( await delay(1000,"Registering user..."))
//    activity.push( await delay(1000,"Logging in..."))
//    activity.push( await delay(1000,"Opening dashboard..."))
//    activity.push( await delay(1000,"Logging out..."))
//    return activity
// } 
// catch (error) {
//    console.error("Something went wrong:", error);
//  }

// }

// userActivity().then( (activity)=>console.log(activity)).catch( (error)=> console.log(TypeError))




// Would you like me to show you how Promise and setTimeout work together in a
//  real-world example (like simulating API loading or delay-based logic)?




// function fetchUserData() {
//    return new Promise((resolve, reject) => {
//      console.log("Fetching user data...");
 
//      // Simulate network delay using setTimeout
//      setTimeout(() => {
//        let success = true; // simulate whether the request succeeded
 
//        if (success) {
//          resolve("✅ User data loaded successfully!");
//        } else {
//          reject("❌ Failed to fetch user data!");
//        }
//      }, 2000); // waits for 2 seconds before resolving
//    });
//  }
 
//  fetchUserData()
//    .then((message) => {
//      console.log(message); // runs if resolved
//    })
//    .catch((error) => {
//      console.log(error); // runs if rejected
//    });







// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// // Create a Car class with properties:

// // name, model, pricePerMinute, and isAvailable (boolean).
// // Add methods:
// // rent(minutes) → returns total rent cost.
// // toggleAvailability() → switches availability.

// // ➡ Example:

// // const car1 = new Car("Toyota", "Corolla", 10, true);
// // console.log(car1.rent(15)); // Output: 150
// // car1.toggleAvailability();
// // console.log(car1.isAvailable); // Output: false



// class car {
//    constructor(name,model,pricePerMinute,isAvailable){
//       this.name = name ,
//       this.model = model,
//       this.pricePerMinute = pricePerMinute,
//       this.isAvailable = isAvailable
//    }
//    rent(minutes){
//       return  this.pricePerMinute * minutes 
//    }
//    toggleAvailability(){
//       return this.isAvailable = !this.isAvailable
//    }
// }

// const car1 = new car("toyota","corolla",12,false) 
// console.log(car1.rent(5));



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// 1. Library System

// Create a Book class with:
// title, author, isBorrowed


// And a Library class that:
// Holds an array of books.
// Has methods:
// addBook(book)
// borrowBook(title) → changes isBorrowed to true if available
// returnBook(title) → marks the book as available again



// class book {
//    constructor(title,author,isBorrowed){
//       this.title = title,
//       this.author = author,
//       this.isBorrowed = isBorrowed
//    }
// }
 
// class Library {
//    constructor(){
//       this.books = []
//    }
//    addBook(book){

//       this.books.push(book)
//       return ` ${book.title} is saved in library`
//    }
//    borrowedBook(title){
//       const book = this.books.find( (b)=> b.title === title )

//       if(!book)  return `❌ Book not found in library`;
//       if(!book.isBorrowed) return `${title} was not borrowed`;

//       book.isBorrowed = true ;
//       return ` ✅ You borrowed${book.title}`
//    }
   
//    returnBook(title){
//       const book = this.books.find((b) => b.title === title);

//       if (!book) return `❌ Book not found in library.`;
//       if (!book.isBorrowed) return `⚠️ ${book.title} was not borrowed.`;
  
//       book.isBorrowed = false;
//       return `📚 You returned "${book.title}".`;
//    }
// }

// const library = new Library();

// // Create some books
// const book1 = new book("Atomic Habits", "James Clear");
// const book2 = new book("Deep Work", "Cal Newport");
// const book3 = new book("Clean Code", "Robert Martin");

// // Add them to the library
// console.log(library.addBook(book1));
// console.log(library.addBook(book2));
// console.log(library.addBook(book3));

// console.log(library.borrowedBook("Deep Work"));  // ✅ Borrow successfully
// console.log(library.borrowedBook("Deep Work"));  // ⚠️ Already borrowed
// console.log(library.returnBook("Deep Work"));  // 📚 Returned
// console.log(library.returnBook("Deep Work"));  // ⚠️ Not borrowed

// console.log(library.books);





// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// 2. Student Result System
// Create a Student class with:
// name, marks (array of numbers)

// Methods:
// addMark(mark)
// calculateAverage()
// getGrade() → return "A", "B", "C", "F" based on average score.
// 🧠 Logic test: handle cases where marks are empty or invalid.




// class student {
//    constructor(name){
//       this.name = name 
//       this.marks = []
//    }
//    addMark(mark){
//       if(typeof mark === "number" && mark >= 0 && mark <= 100){
//          return  this.marks.push(mark)
//       } else console.log(`Marks should be an number `);   
//    }
//    calculateAverage(){
//     const sum =  this.marks.reduce(  (pre,curr) => {
//             return pre + curr
//       },0)
//    let average = sum / this.marks.length
//    return average
//    }

//    getGrade(){
//       if (this.marks.length === 0) return "No marks available";

//       if(this.calculateAverage() >= 90){
//          console.log(`A`);
//       }else if( this.calculateAverage() >=75){
//          console.log(`B`);
//       }else if(this.calculateAverage() >= 60){
//          console.log(`C`);
//       } else if(this.calculateAverage() < 60){
//          console.log(`F`);
//       } else console.log(`Something is WRONG!`);
      
      
//    }
// }

// const std1 = new student('Sami');

// std1.addMark("abc")
// std1.addMark(94)
// std1.addMark(86)

// console.log(std1.marks);
// console.log(std1.calculateAverage());
// console.log(std1.getGrade());


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------







// let a =[1,2,4,5,6,7,83,9,3]
// let odd =a.filter(num=> num %2 !=0).sort();
// console.log(odd)



// let input = prompt('Enter Number')

// if(input === '' || typeof input === "string"){
//     alert('Enter Valid  Numbers only ')
// } else if( input % 2 == 0 ){
//     alert(`Even Number`)
// } else if(input % 2 !== 0){
//     alert('ODD Number')
// }

