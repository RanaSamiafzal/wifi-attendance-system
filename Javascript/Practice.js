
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





let array = [
  { car : "Civic",color :  "black",price : 1200000},
  { car : "Civic",color :  "pink",price  : 1206000},
  { car : "audi",color  :  "pink",price  : 3200000},
  { car : "audi",color  :  "pink",price  : 1200500}
]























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




