
// // DAY 1 :


// // 1. String Basics:
// // Create a string variable city with value "Lahore".
// // Print its length.
// // Print the first and last character.


// let str = "lahore";
// console.log(str.length);
// console.log(str[0]);
// console.log(str[str.length - 1]);


// // --------------------------------------------------------------------------------------------------------------------------------------------------


// // 2. Numbers Basics:
// // Store your age in a variable.
// // Add 5 years and print the result.



// let age = 21 ;
// let newAge = age + 5;
// console.log(newAge);


// //  --------------------------------------------------------------------------------------------------------------------------------------------------


// // 3. Array Basics:

// // Create an array of 3 fruits.
// // Add one more fruit at the end.
// // Print the array length.




// let fruits = ["apple","banana","peach"];
// fruits.push("mango")
// console.log(fruits.length);



// //  --------------------------------------------------------------------------------------------------------------------------------------------------



// // 4. Object Basics:

// // Create an object student with keys: name, rollNo, class.
// // Print student.name.




// let user = {
//     name : "Sami",
//     rollNo : 1201,
//     class: 10
// }
// console.log(user.name);



// //  --------------------------------------------------------------------------------------------------------------------------------------------------


// // 5. Function Basics:

// // Write a function sayHello that prints "Hello, World!".
// // Call the function.


// function sayHello(){
//     console.log("Hello,World");
// }
// sayHello(); // Output: Hello,World


// //  --------------------------------------------------------------------------------------------------------------------------------------------------


// // 6 Real-world Mini Challenge (Easy)

// // Make a Shopping Cart (very basic):
// // Create an array cart with 2 items (strings).
// // Add a 3rd item.
// // Create an object user with your name and cart.
// // Write a function showCart(user) that prints:
// // "Ali's cart has: item1, item2, item3"



// let cart = ["item1","item2",];
// cart.push("item3");

// let user = {
//     name : "Sam",
//     cart :cart,   
// }
// function showCart(user){
//     return `${user.name}'s cart has : ${user.cart} `
// }
// console.log(showCart(user)); // Output: Sam cart has : item1,item2,item3




// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // DAY 2 : 

// // 1.  String Practice
// // Create a string "JavaScript".
// // Print the second character and the last character.


// let name ="SamiAfzal"
// console.log(name.charAt(1));
// console.log(name.charAt(name.length-1));




// //  --------------------------------------------------------------------------------------------------------------------------------------------------


// // 2. Number Practice

// // Store 10 in a variable.
// // Multiply it by 5 and then subtract 8.
// // Print the result.



// let num = 10 ;
// let result = (num * 5) - 8;
// console.log(result);



// //  --------------------------------------------------------------------------------------------------------------------------------------------------



// // 3. Array Practice

// // Create an array colors with "red", "green".
// // Add "blue" at the beginning.
// // Remove the last element.
// // Print the final array.



// let color = ["red","green"]
// color.unshift("blue")
// color.pop()
// console.log(color);



// //  --------------------------------------------------------------------------------------------------------------------------------------------------




// // 4.Object Practice

// // Create an object car with keys: brand, model, and year.
// // Print car.model.
// // Change the year value to a new year.
// // Print the updated object.




// let car = {
//     brand : "Civic",
//     model : "turbo",
//     year : 2020
// }
// console.log(car.model);
// car.year = 2022;
// console.log(car);



// //  --------------------------------------------------------------------------------------------------------------------------------------------------




// // 5.Function Practice

// // Write a function square(num) that returns the square of a number.
// // Call it with 4 and print the result.


// function square(num) {
//     return num*num 
// }
// console.log(square(4));



// //  --------------------------------------------------------------------------------------------------------------------------------------------------


// // 6. 📌 Part 3: Real-World Mini Challenge

// // 👉 Build a Student Report

// // Create an object student with:
// // name
// // marks (array of 3 subjects)
// // Write a function calculateAverage(student) that:
// // Takes the student object
// // Calculates the average of marks
// // Prints
// // "Ali's average marks: 85"


// let student = {
//     name : "Ali",
//     marks : [80, 90, 70]
// }
// function calculateAverage(student){
//     let sum = 0;
//     sum = student.marks.reduce((acc, mark) => acc + mark, 0);
// let average = sum/student.marks.length
// console.log(`${student.name}'s average marks: ${average}`)
// }
// calculateAverage(student);


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// let numbers = [10,20,30];
// let copyNumber =[...numbers,40,50]
// console.log(copyNumber);


// let nested = [1,[2,3],[4,[5,6]]];
// console.log(nested.flat(Infinity));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// let boys = ["Ali","Ahmed"];
// let girls = ["Sara","Ayesha"];

// let students = ["Teacher",...boys,...girls,"Class Monitor"]
// console.log(students);


// let marks = [[80,90],[70,85],[60,[95,100]]];

// console.log(marks.flat(Infinity));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// let cricket = ["bat", "ball"];
// let football = ["goal", "keeper"];

// let merged = ["sports",...cricket,...football,"Trophy"];
// console.log(merged);



// let data = [1,[2,3],[4,[5,[6,7]]]];
// // Expected: [1,2,3,4,5,6,7]
// console.log(data.flat(Infinity));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// let arr = ["Pen","Pencil"]
// arr.push("eraser","Sharpener")
// arr.pop()
// console.log(arr);



// let number = [5,10,15]
// number.push(20,25)

// console.log(number.pop(),number);




// let history = []
// history.push("google.com")
// history.push("youtube.com")
// history.push("github.com")

// history.pop()

// console.log(history);


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// let sentence = "Javascript is fun";
// let sentenceTOUppercase = sentence.toUpperCase();

// console.log(sentenceTOUppercase);
// console.log(sentenceTOUppercase.includes("fun"));





// let marks = 87 
// if(marks >= 90){
//     console.log(`Grade A `);   
// }
// else if(marks >= 80){
//     console.log(`Garde B`);   
// }
// else console.log("Grade C");




// let number = [2, 4, 6, 8, 10] 

// let NewNumber = [];
// number.forEach(num => {
//     NewNumber.push(num * 2);
// });
// console.log(NewNumber);




// function isEven(num){
//     if(num % 2 === 0) {
//         return `Even`;
//     } else {
//         return `Odd`;
//     }
// }
// console.log(isEven(7));
// console.log(isEven(10));








// let library = [
//     { title: "The Alchemist", author: "Paulo Coelho" },
//     { title: "Atomic Habits", author: "James Clear" }
// ];

// function showLibrary(library) {
//     return library.map(book => `${book.title} by ${book.author}`).join(", ");
// }

// console.log(`Library has: ${showLibrary(library)}`);

// // OR 

// let library1 = [
//     { title: "The Alchemist", author: "Paulo Coelho" },
//     { title: "Atomic Habits", author: "James Clear" }
// ];

// function showLibrary(library1) {
//     let result = "";
//     for (let book of library1) {
//         result += `${book.title} by ${book.author}, `;
//     }
//     return result.slice(0, -2); // Remove trailing comma and space
// }

// console.log(`Library has: ${showLibrary(library1)}`);


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// function reverseString(Str){
//     return Str.split('').reverse().join('');    // first it  divide the string then reverse and then join 
// }
// console.log(reverseString("hello"));






// function VowelCount(string){
//     let vowel = "AEIOUaeiou"
//     let count = 0 ;
//     for(let i=0 ; i < string.length ; i++ ){
//         if(vowel.includes(string[i])){
//             count ++
//         }
//     }
//     return count 
// }
// console.log(VowelCount("Sami"));







// function findLargestNumber(arr){
//     // Handle empty array case
//     if (arr.length === 0) {
//         return null;
//     }
    
//     let largest = arr[0]; // Start with the first element
    
//     for(let num of arr){
//         if (num > largest) {
//             largest = num;
//         }
//     } 
//     return largest;
// }
// console.log(findLargestNumber([2,5,21.5,30,305.6,305.7])); // Should output 305.7






// let student = {
//     name : "sami",
//     age : 21 ,
//     grade : "A"
// }

// for(let obj of Object.entries(student)){
//     console.log(obj);   
// }






// function isPalindrome(word){
//     let  reverse = word.split("").reverse().join("");
//     if(reverse === word){
//         return true
//     }
//     else false 
// }
// console.log(isPalindrome("level"));
// console.log(isPalindrome("hello"));



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// function factorialCalculate(num){
//     let result = 1 ;
//     for(let i = 1 ; i <= num ; i++){
//         result *= i 
//     }
//     return result
// }
// console.log(factorialCalculate(5));





// function countWords(sentence){
//     let words = sentence.trim().split(" ")
//     return words.length
// }
// console.log(countWords("HEllo ,I am Sami"));







// function largestOfTwoNumber(num1, num2){
//     if (num1 > num2) {
//         return num1 
//     }
//         else return num2 
// }
// console.log(largestOfTwoNumber(20,20.1));





// function reverse(str){
//   return  str.split("").reverse().join("")
// }
// console.log(reverse("Javascript"));




// function SumOfNaturalNumber(n){
//     let result = 0 ;
//     for( let i= 0 ; i <= n ; i++){
//         result +=  i ; 
//     }
//     return result ;
// }
// console.log(SumOfNaturalNumber(5));





// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// let movies  = ["Animal","Dark","From"]
// console.log(movies[1]);



// let student = {
//   name : "Sam",
//   age : 21 ,
//   grade : "A"
// }
// console.log(student.age);
// console.log(student["grade"]);



// function square(num){
//   return num * num
// }
// console.log(square(5));





// let array = [
//   { car : "Civic",color :  "black",price : 1200000},
//   { car : "Civic",color :  "pink",price  : 1206000},
//   { car : "audi",color  :  "pink",price  : 3200000},
//   { car : "audi",color  :  "pink",price  : 1200500}
// ]
// let modelTracker = {};      // to store sum & count per model
// let highestPrice = -Infinity; 
// let highestPriceModel = "";
// let highestPriceIndex = -1;


// array.forEach((obj, index) => { 
//   if (modelTracker[obj.car]) {
//     modelTracker[obj.car].sum += obj.price;
//     modelTracker[obj.car].count += 1;
//   } else {
//     modelTracker[obj.car] = { sum: obj.price, count: 1 };
//   }
//   if (obj.price > highestPrice) {
//     highestPrice = obj.price;
//     highestPriceModel = obj.car;
//     highestPriceIndex = index;
//   }})

//   console.log("Model Tracker (sum & length):", modelTracker);
//   console.log("Highest Price:", highestPrice);
//   console.log("Highest Price Model:", highestPriceModel);
//   console.log("Index of Highest Price Model:", highestPriceIndex);
  


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// // Tasks:
// // Find the total cost of all items in the cart.
// // Get the list of product names only (array of strings).
// // Find the product with the highest price.
// // Filter items where quantity > 1.


// let cart = [
//   { product: "Shirt", price: 1200, quantity: 2 },
//   { product: "Jeans", price: 2500, quantity: 1 },
//   { product: "Shoes", price: 4000, quantity: 1 },
//   { product: "Cap", price: 500, quantity: 3 }
// ];


// function shoppingCart(cart){
//   let totalCostOfItem = cart.reduce((pre,curr) => pre + curr.price *curr.quantity,0)
//   let productNames = cart.map(item => item.product) 
//   let highestProduct = cart.reduce((max,item) => item.price > max.price? item : max)
//   let  quantityHigherThanOne = cart.filter(item =>item.quantity >1)
//   return {
//     totalCostOfItem,
//     productNames,
//     highestProduct,
//     quantityHigherThanOne
//   }
// }

// console.log(shoppingCart(cart));



// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // Tasks:
// // Find the average marks of all students.
// // Sort students in descending order of marks.
// // Get only the names of students who scored above 80.
// // Find the topper’s name using reduce().



// let students = [
//   { name: "Ali", marks: 78 },
//   { name: "Sami", marks: 92 },
//   { name: "Ahmed", marks: 65 },
//   { name: "Zara", marks: 88 }
// ];


// function StudentClass(students) {
//   // 1. Average marks
//   let sum = students.reduce((sum, student) => sum + student.marks, 0);
//   let average = sum / students.length;

//   // 2. Sort descending by marks
//   let sorted = [...students].sort((a, b) => b.marks - a.marks);

//   // 3. Students who scored above 80 (names only)
//   let above80 = students
//     .filter(student => student.marks > 80)
//     .map(student => student.name);

//   // 4. Topper using reduce
//   let topper = students.reduce((best, student) =>
//     student.marks > best.marks ? student : best
//   );

//   return {
//     average,
//     sorted,
//     above80,
//     topper: topper.name
//   };
// }

// // Logic 

// // [...students] → Spread operator
// // students is the original array.
// // ...students spreads (copies) all elements into a new array.
// // Why? Because .sort() changes (mutates) the array
// // If we directly sort students, we lose the original order.
// // By using [...students], we keep the original students safe.
// // 2. .sort((a, b) => b.marks - a.marks)
// // .sort() compares two elements at a time.
// // Here a and b are two student objects from the array.
// // 👉 Logic:
// // If result < 0 → a comes before b.
// // If result > 0 → b comes before a.
// // 3. b.marks - a.marks
// // Suppose we compare:
// // a = { name: "Ali", marks: 78 }
// // b = { name: "Sami", marks: 92 }
// // b.marks - a.marks = 92 - 78 = 14 (positive number).
// // Since result > 0 → put b before a → Sami comes before Ali.
// // This ensures descending order (highest marks first).

// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// // Tasks:
// // Filter movies released after 2010.
// // Sort movies by rating (highest first).
// // Extract only the movie titles in an array.
// // Find the average rating of all movies.

// let movies = [
//   { title: "Inception", rating: 8.8, year: 2010 },
//   { title: "Interstellar", rating: 8.6, year: 2014 },
//   { title: "Tenet", rating: 7.5, year: 2020 },
//   { title: "The Dark Knight", rating: 9.0, year: 2008 }
// ];

// function  cinemaFilter(movies){
//   let movieAfter2010 =  movies.filter(item => item.year > 2010).map(item => item.title)
//   let sortByRating = [...movies].sort((b,a)=>a.rating - b.rating)
//   let MovieNames = movies.map(name => name.title)
//   let sum = movies.reduce((sum, movie) => sum + movie.rating, 0);
//     let averageRating = sum / movies.length;

//   return { movieAfter2010,
//     sortByRating,
//     MovieNames,
//     averageRating
//    }
// }

// console.log(cinemaFilter(movies));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // Tasks:
// // Find all delivered orders.
// // Find the total revenue from delivered orders.
// // Check if any pending orders exist.
// // Get an array of order IDs only.




// let orders = [
//   { id: 101, status: "delivered", amount: 5000 },
//   { id: 102, status: "pending", amount: 2000 },
//   { id: 104, status: "cancelled", amount: 3000 },
//   { id: 104, status: "delivered", amount: 3500 },
//   { id: 104, status: "pending", amount: 9000 }
// ];


// function ShopOrder(orders) {
//   let deliveredOrdered = orders.filter(item => item.status == "delivered")
//   let TotalRevenueFromDelivered = deliveredOrdered.reduce((sum,item)=> sum + item.amount,0)
//   let pendingOrder = orders.filter(item => item.status == "pending")
//   let orderIDonly = orders.map(item => item.id)

//   return {
//     deliveredOrdered ,
//     TotalRevenueFromDelivered,
//     pendingOrder,
//     orderIDonly
    
//   }
// }
// console.log(ShopOrder(orders));






// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------







// // Tasks:
// // Find the highest-paid employee.
// // Increase every salary by 10% using map().
// // Get a list of employees earning more than 50000.
// // Find the average salary.




// let employees = [
//   { name: "Ali", salary: 40000 },
//   { name: "Sara", salary: 60000 },
//   { name: "Sami", salary: 55000 },
//   { name: "Ayesha", salary: 75000 }
// ];


// function employeeSalary(employees){
//   let highestPaidEmployee = employees.reduce((high,employee)=> employee.salary > high.salary? employee : high)
//   let increment = employees.map( (increment) => increment.salary*0.10+increment.salary)
//    // Full objects after increment
//   let incrementedEmployeesWholeObject = employees.map(employee => ({
//     ...employee, // keep the original properties (name, etc.)
//     salary: employee.salary + employee.salary * 0.10 // increase by 10%
//   }));


//   let salaryMoreThan50K = employees.filter(employee => employee.salary > 50000)
//   let sum = employees.reduce((sum,employee)=> sum + employee.salary,0)
//   let averageSalary = sum/employees.length 

//   return {
//     highestPaidEmployee ,
//     increment,
//     incrementedEmployeesWholeObject,
//     salaryMoreThan50K,
//     averageSalary
//   }
// }
// console.log(employeeSalary(employees));







// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



































// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // 1. Normalize  phone input :

// // Real-world: users enter phone numbers in many formats.
// // Task: write function normalizePhone(input) that:
// // strips non-digit characters,
// // if it starts with 0 replace with country code +92 (Pak example), else if starts with 92 add + prefix,
// // returns null if resulting digits are not 11 or 12 (depending on presence of country code).
// // (Edge cases: multiple +, spaces, parentheses.)
// // Example: normalizePhone("123-456-7890") returns "1234567890"
// // Example: normalizePhone("+92 123 456 7890") returns "923412345
// // Example: normalizePhone("123 456 7890") returns "92341234567890


// function normalizePhone(input){
//     // Remove non-digit characters
//     let digits = '';
//     for (let char of input) {
//         if (char >= '0' && char <= '9') {
//             digits += char;
//         }
//     }
//     // if it starts with 0 replace with country code +92 (Pak example),
//     if (digits.startsWith('0')) {
//         digits = '92' + digits.slice(1);
//         }
//         // else if starts with 92 add + prefix,
//         else if (digits.startsWith('92')) {
//             digits = '+' + digits;
//             }
//             // returns null if resulting digits are not 11 or 12 (depending on presence of country)
//             //  (Edge cases: multiple +, spaces, parentheses.)
//             if (digits.length !== 11 && digits.length !== 12) {
//                 return null ;
//                 }
//                 return digits;
//                 }
// console.log(normalizePhone("03215594873"));
                


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// // 2. Slug Generator

// // 🔑 Hints (no regex):
// // Use .trim().
// // Loop through characters: if it’s a letter/number, keep it; if it’s a space or symbol, push "-".
// // After building, replace multiple - manually (loop and skip if the previous char was already -).
// // Remove - at start/end with .slice().

// // ⚠️ Pitfalls:
// // Forgetting to lowercase.
// // Leaving multiple consecutive -.
// // Returning slug with trailing dash.
// // Example: " Hello, World! JS 101 " → "hello-world-js-101".


// function toSlug(title) {
//     let string = title.trim().toLowerCase();
//     let slug = '';
//     let prevDash = false;

//     for (let char of string) {
//         if ((char >= 'a' && char <= 'z') || (char >= '0' && char <= '9')) {
//             slug += char;
//             prevDash = false;
//         } else {
//             if (!prevDash) {
//                 slug += '-';
//                 prevDash = true;
//             }
//         }
//     }

//     // Remove leading and trailing dashes
//     if (slug.startsWith('-')) {
//         slug = slug.slice(1);
//     }
//     if (slug.endsWith('-')) {
//         slug = slug.slice(0, -1);
//     }

//     return slug;
// }

// console.log(toSlug(" Hello, World! JS 101 "));


// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // 3. CSV Line Parser  :


// // Task: function parseCSVLine(line) — simple parser that splits by comma but respects double quotes 
// // (no nested quotes required). Return array of fields.

// // 🔑 Hints (no regex):
// // Use a loop through the string.
// // Track a insideQuotes boolean.
// // If current char is , and not insideQuotes, close current field and start a new one.
// // If current char is ", flip the insideQuotes flag.
// // Otherwise, add char to current field.

// // ⚠️ Pitfalls:
// // Not handling trailing commas → last empty field lost.
// // Forgetting to reset temporary field variable after pushing.
// // Assuming every line will have quotes (many don’t).




// // ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// let arr = [1,30,23,51,1,9,2]
// let sum = 0

// for (let i = 0; i < arr.length; i++) {
//     sum += arr[i] 
// }


// for(let val of arr){
//     sum += val
// }
// console.log(sum);



// let result = arr.reduce((sum,value)=> sum + value ,0 )
// console.log(result);

