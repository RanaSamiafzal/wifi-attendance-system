// // Strings  and numbers And Math methods 


// // ------------------------------------------------------------------------------------------------------------------
// // 1. String Length Check
// // Q: Write a function that checks if a string has more than 10 characters.
// // Input: "JavaScript"

// function hasMoreThanTenChars(str){
//     return str.length > 10;
// }
// console.log(hasMoreThanTenChars("JavaScript")); // Output: false
// console.log(hasMoreThanTenChars("Hello, World!")); // Output: true

// // ------------------------------------------------------------------------------------------------------------------

// // 2. Capitalize First Letter
// //  Q: Convert "hello" into "Hello" using string methods.

// function capitalFirstLetter(str){
//     let firstLetter = str.charAt(0);
//     firstLetter = firstLetter.toUpperCase();
//     return firstLetter + str.slice(1);

// }
// console.log(capitalFirstLetter("hello")); // Output: "Hello"


// // ------------------------------------------------------------------------------------------------------------------


// // 3. Reverse a Number

// // Q: Reverse the digits of a number.
// // Input: 12345
// // Expected Output: 54321

// function reverseNumber(num){
//     let reverse  = num.split('').reverse().join('') ;
//     return reverse ;
// }
// console.log(reverseNumber("12345")); // Output: "54321"

// // ------------------------------------------------------------------------------------------------------------------


// // 4. Count Vowels
// //  Q: Count how many vowels are in the string "development".
// //  Input: "development"

// function vowelCount(str){
//     let vowels = "aeiouAEIOU";
//     let count = 0
//     for(let i=0 ; i<str.length ; i++){
//         if(vowels.includes(str[i])){
//             count++ ;   
//         }
//     }
//     return count;
// }
// console.log(vowelCount("development")); // Output: 4


// // ------------------------------------------------------------------------------------------------------------------


// // 5. String Contains Digit
// // Q: Check if the string contains any digit.
// // Input: "Hello123"
// // Expected Output: true

// function isStringContainNumber(str){
//     const regex = /\d/; // Regular expression to check for digits
//     return regex.test(str);
// }
// console.log(isStringContainNumber("Hello123")); // Output: true
// console.log(isStringContainNumber("Hello")); // Output: false

// OR

//  function isStringContainNumber(str) {
//    for (let i = 0; i < str.length; i++) {
//        if (!isNaN(str[i]) && str[i] !== ' ') {
//            return true;
//        }
//    }
//    return false;
// }
// console.log(isStringContainNumber("Hello123")); // Output: true

// // ------------------------------------------------------------------------------------------------------------------


// //6. Multiply Digits in a String
// // Q: Multiply all numeric characters in "a1b2c3" → Output should be 6 (1*2*3)

// function multiplyDigitsInString(str) {
//     let product = 1;
//     for (let i = 0; i < str.length; i++) {
//         if (!isNaN(str[i])) {
//             product *= parseInt(str[i]);
//         }
// }
// return product;
// }
// console.log(multiplyDigitsInString("a1b2c3")); // Output: 6
// console.log(multiplyDigitsInString("abc")); // Output: 1 (no digits, so product is 1)
//  console.log(multiplyDigitsInString("123")); // Output: 6 (1*2*3)
// console.log(multiplyDigitsInString("a4b5c6")); // Output: 120 (4*5*6)

// // ------------------------------------------------------------------------------------------------------------------


// // 7. Check Palindrome
// //Q: Check if "madam" is a palindrome.A palindrome is a word, phrase, number, or other sequence of characters that reads the same forward  
// // and backward (ignoring spaces, punctuation, and capitalization).

// function isPalindrome(str) {
//     str = str.toLowerCase();
//     let reversedStr = str.split('').reverse().join(['']);
//     return str ===reversedStr ;
// }
// console.log(isPalindrome("madam")); // Output: true
// console.log(isPalindrome("hello")); // Output: false




// // ------------------------------------------------------------------------------------------------------------------


// // 8. Pad a Number
// // Q: Make a 3-digit number always appear with 3 digits, even if it's 7 → Output: "007"\
// // pad a number with leading zeros to ensure it has at least 3 digits.
// // pad() is a method that pads the current string with a given string (in this case, '0') until the resulting string reaches a specified length (3 in this case).

// function padNumber(num){
//     return num.toString().padStart(3, '0');
// }
// console.log(padNumber(7)); // Output: "007"
// console.log(padNumber(123)); // Output: "123"
// console.log(padNumber(100)); // Output: "100"
// console.log(padNumber(99)); // Output: "099"
// console.log(padNumber(1)); // Output: "001"


// // another example of pad() method 


// const str = "5";

// console.log(str.padStart(2, "0"));
// // Expected output: "05"

// const fullNumber = "2034399002125581";
// const last4Digits = fullNumber.slice(-4);
// const maskedNumber = last4Digits.padStart(fullNumber.length, "*");

// console.log(maskedNumber);
// // Expected output: "************5581"


// // ------------------------------------------------------------------------------------------------------------------

// //  Uppercase Count
// // Q: Count how many uppercase letters exist in "JavaScriptIsFun".

// function checkUpperCaseLetter(str){
//     let count = 0;
//     for (let i=0 ; i < str.length ; i++){
//         if (str[i] === str[i].toUpperCase()){
//             count++;
//     }
// }
// return count;
// }
// console.log(checkUpperCaseLetter("JavaScriptIsFun")); // Output: 3

// // ------------------------------------------------------------------------------------------------------------------



// // 10. Format Phone Number
// // Q: Turn an array [1,2,3,4,5,6,7,8,9,0] into a string "(123) 456-7890"

// function phoneNumberFormatting(arr){
//     let str = arr.join("");
//     let formattedStr = `(${str.slice(0,3)}) ${str.slice(3,6)}-${str.slice(6)}`;
//     return formattedStr;
// }
// console.log(phoneNumberFormatting([1,2,3,4,5,6,7,8,9,0])); // Output: "(123) 456-7890"



// // ------------------------------------------------------------------------------------------------------------------


// // 11 Remove Duplicates
// //Q: Remove duplicate characters from "aabbccdd" → Output: "abcd"

// function repetitionCheckInString(str){
//     let uniqueChars = "";
//     for (let i = 0; i < str.length; i++) {
//         if (!uniqueChars.includes(str[i])) {
//             uniqueChars += str[i];
//             }
//             }
//             return uniqueChars;
//             }
//             console.log(repetitionCheckInString("aabbccdd")); // Output: "abcd"

// // ------------------------------------------------------------------------------------------------------------------

// //  12. Count Digits in Number
// // Q: Count how many digits are in 928374.Output: 6

// function digitCount(number){
//     return number.toString().length;
// }
// console.log(digitCount(928374)); // Output: 6


// // ------------------------------------------------------------------------------------------------------------------



// // 13.  word extractor input "Hello, world" extract world from string 

// function wordExtractorFromStr(str){
//     let words = str.split(' ');
//     let count = 0;
//     for (let i = 0; i < words.length; i++) {
//         if (words[i].toLowerCase() === "world") {
//             return words[i];
//             }
//             else   count++;
//         }      
// }
// console.log(wordExtractorFromStr("Hello, wold Hello abauv, vbw n helllo worlds  an, word")); // Output: "world"

// // ------------------------------------------------------------------------------------------------------------------


// // 14. return upto 2 decimal number 

// function roundUpto2(number){
//     let round  = Math.round(number *100) / 100 ;
//     return round;   
// }
// console.log(roundUpto2(3.141592653589793)); 

// // OR 
 
// function round(number){
//     let round = number.toFixed(2);
//     return round;
// }
// console.log(round(3.141592653589793));  // Output: 3.14

// // ------------------------------------------------------------------------------------------------------------------


// // 15. Compare Numeric Strings
// // Q: Which is greater: "25" or "100"? Why?

// function findGreaterNumberInStr(str1,str2){
//     let str1ToNumber = Number(str1);
//     let str2ToNumber = Number(str2);
//     if(str1ToNumber < str2ToNumber ){
//         return str2;
//     }
//     else if(str1ToNumber > str2ToNumber){
//             return str1;
//             }
//         else{
//             return "Both are equal";
//             }
// }
// console.log(findGreaterNumberInStr("25","100")); // Output: "100"


// // ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


//                                                STRING METHOD'S


// ----------------------------------------------------------------------------------------------------------
// 1.  charAt(index) :
//         Returns the character at a specific index in a string. Index starts at 0.
//  example  ; 
//         let str = "JavaScript";
//         console.log(str.charAt(0)); // Output: "J"

// ----------------------------------------------------------------------------------------------------------

// 2.  charCodeAt(index) :
//          Returns the Unicode of the character at a specific index in a string
//    example ;
//           let str = "ABC";
//            console.log(str.charCodeAt(1)); // Output: 66 ("B")
//            let  txt = " Zebra"
//            console.log(txt.charCodeAt(0)); // Output: 90 ("Z")

// ----------------------------------------------------------------------------------------------------------

// 3.  codePointAt(index) ;     
//           The codePointAt() method of String values returns a non-negative integer that is the Unicode 
// code point value of the character starting at the given index. Note that the index is still based on 
// UTF-16 code units, not Unicode code points.
//    example ;
//         let emoji = "💖";
//         console.log(emoji.codePointAt(0)); // Output: 128150
//         
// ----------------------------------------------------------------------------------------------------------

// // MINI TASK  ;

//  function analyzeString(str){
//     let getFirstIndexCharacter = str.charAt(0);
//     let getSecondIndexASCIICode = str.charCodeAt(1);
//     let getLastIndexCodePoint = str.codePointAt(str.length - 1)
//     return `First Index Character is ${getFirstIndexCharacter},
// Second Index ASCII Character Code is ${getSecondIndexASCIICode}, 
// Last Index character Code Point is ${getLastIndexCodePoint}`;
//  }
// console.log(analyzeString("Cat"));


// --------------------------------------------------------------------------------------------------------------------------------------------
// --------------------------------------------------------------------------------------------------------------------------------------------

// 4. slice(start, end) ;
//        The slice() method extracts a section of a string and returns it as a new string.
//        The slice() method returns the characters from the start position, up to but not including the
//        end position.
//        If the start or end index is negative, it is treated as 0 or the end of the string, respectively.
//        If the start index is greater than the end index, the method returns an empty string.
//    example ;
//         let str = "Hello, World!";
//         console.log(str.slice(0, 5)); // Output: "Hello"
//         console.log(str.slice(7, 12)); // Output: "World"
//         console.log(str.slice(-4)); // Output: "!ld"

// ----------------------------------------------------------------------------------------------------------

// 5.  substring(start, end) ;
//        The substring() method returns the characters in a string between two specified indices.
//        if the start is greater than end than it swap the them like substring(5,2) = substring(2,5)
//        if the start or end index is negative, it is treated as 0 or the end of the string, respectively.

//    example ;
//         let str = "Hello, World!";
//         console.log(str.substring(0, 5)); // Output: "Hello"
//         console.log(str.substring(7, 12)); // Output: "World"
// .       console.log(text.substring(4, 0));  // "Java" (swaps 4 and 0)


// ----------------------------------------------------------------------------------------------------------


// 6. substr(start, length) ⚠️ Deprecated ;
//        The substr() method returns the characters in a string between two specified indices.

// .  example ;
//         let str = "Hello, World!";
//         console.log(str.substr(0, 5)); // Output: "Hello"
//         console.log(str.substr(7, 5)); // Output: "World"
//         console.log(str.substr(7)); // Output: "World!"
//         console.log(str.substr(-4)); // Output: "!ld"



// ----------------------------------------------------------------------------------------------------------

// MINI TASK 

// function fun(str){
//     let first3Characters =  str.slice(0,3);
//     let middlePartCharacters =  str.substring(3,7);
//     let last4Characters = str.substr(-4);
//     return `first 3 Characters of name are  "${first3Characters}",
// middle part of name are "${middlePartCharacters}",
// last 4 characters of name are "${last4Characters}"`;
// }
// console.log(fun("Muhammad"));











// // -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

//  MATH 

// // precision and rounding
// // Q: Round a number to 2 decimal places

// function roundToTwoDecimalPlaces(num) {
//     return Math.round(num * 100) / 100;
// }
// console.log(roundToTwoDecimalPlaces(3.14159)); // Output: 3.14

// // precision 

// function precision(num, decimalPlaces) {
//     return parseFloat(num.toFixed(decimalPlaces));
// }
// console.log(precision(3.14159, 2)); // Output: 3.14



// const num = 123.574949 ;
// console.log(num.toPrecision(10)); // Output: "123.6"
// console.log(num.toPrecision(5)); // Output: "123.57"


// // -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// Math Object Examples
// The Math object provides various mathematical constants and functions.
// It is a built-in object in JavaScript that has properties and methods for mathematical constants and functions.
// The Math object is not a constructor, so you cannot create instances of it.
// You can use it directly without creating an instance.
// Math object provides properties and methods for mathematical constants and functions.
// For example, you can use Math.PI to get the value of π (pi), or Math.sqrt() to calculate the square root of a number.

// console.log(Math);

// console.log(Math.random()); // Output: Random number between 0 and 1
// console.log(Math.floor(Math.random() * 10)+1); // Output: Random integer between 1 and 10
// console.log(Math.ceil(4.2)); // Output: 5
// console.log(Math.floor(4.7)); // Output: 4
// console.log(Math.round(4.5)); // Output: 5
// console.log(Math.max(1, 5, 3)); // Output: 5
// console.log(Math.min(1, 5, 3)); // Output: 1
// console.log(Math.abs(-10)); // Output: 10

// // there is generic formula that we create for setting the minimum and maximum value using Math.random()
// const min = 10;
// const max = 20;

// console.log(Math.floor(Math.random() * (max - min + 1)) + min); // Random integer between min and max


