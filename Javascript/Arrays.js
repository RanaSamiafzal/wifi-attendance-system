// ARRAYS ;
// An Array in JavaScript is a special type of object used to store ordered collections of values (elements).
//These values can be of any data type — numbers, strings, objects, other arrays (nested arrays), functions, or even mixed types.
// Arrays are denoted by square brackets [] and elements are separated by commas.
// Arrays are zero-indexed, meaning the first element is at index 0.
// Arrays are mutable, meaning they can be changed after they are created.
// Arrays are reference types, meaning they are passed by reference.
// Arrays are dynamic, meaning they can grow or shrink as elements are added or removed.
// Arrays are iterable, meaning they can be looped over using a for loop or a foreach loop.

// Example :  
//  let arr = [1, "Hello", true, {name: "Ali"}, [2, 3]];

// //---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


//  *************************************************** NOTE ! *************************************************** 

// JavaScript arrays are built on top of normal objects, but they have two special rules that make them act like “lists” sized by a length number.
// Two special rules (in easy terms):

// 1.  Array index names are a special kind of property name :
// Think of an array as an object with many properties.
// A “normal” array element at position i is stored as a property whose name is the string version of i (like "0", "1", "42").
// These property names are considered “array indices” when:
// The name is a number in string form (for example "0", "42").
// It isn’t the last tricky value (the spec excludes the very end value 2^32 - 1).
// So examples:
// "0" and "42" are valid array indices.
// "01" is not (because it’s not the plain numeric string form).
// In short: only certain numeric-looking strings are treated as real array slots.

// 2. The length property :
// Every array has a length value.
// The length always equals one more than the largest index that actually exists in the array.
// If you put something at arr[100], the length becomes 101.
// If you shrink the length (set arr.length to a smaller number), any elements with index greater than or equal to the new length disappear.
// For example, if the array had entries at 0…99 and you set length = 50, the elements at 50–99 are removed.


// //---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // Arrays are mutable → you can change their contents without changing their reference.
// let arr = [1, 2, 3];
// arr[0] = 99;
// console.log(arr); // [99, 2, 3]

// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

// // Creation of array ; 

// // There are several ways to create an array in JavaScript. but two main ways are : 
// // 1. Using the Array constructor : let num = new Array(3); // empty array with length 3
// // 2. Using the literal syntax    : let num = [1, 2, 3];


// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // Shallow Copy VS  Deep Copy ;


// // Shallow Copy :
// // A shallow copy of an array creates a new array and then, instead of copying the actual elements
// // of the original array, it inserts references to the original elements.
// // This means that if you modify the original array, the copied array will also be modified.
// // Example :
// /* The code snippet you provided is demonstrating the concept of shallow copy in JavaScript arrays.
// Here's a breakdown of what the code is doing: */

// let arr1 = [1, 2, 3];
// let arr2 = arr1.slice(); 
// arr1.push(4);
// console.log(arr2); // [1, 2, 3]
// console.log(arr1); // [1, 2, 3, 4]
// arr2.push(5);
// console.log(arr1); // [1, 2, 3, 4]
// console.log(arr2); // [1, 2, 3, 5]
// arr1[0] = 99;
// console.log(arr2); // [99, 2, 3, 5]
// console.log(arr1); // [99, 2, 3, 4]


// // basically  arrays in javascript give us  shallow copy, ts means that  if we  refer the value of arr1 to arr2,
// // then any change in arr1 will be reflected in arr2, but if we change in arr2 it will not shows any change in arr1 because
// // arr2 is a copy of arr1 and it is not a reference to arr1.

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// // Deep Copy :
// // A deep copy of an array creates a new array and then, instead of inserting references to the
// // original elements, it inserts copies of the original elements.
// // This means that if you modify the original array, the copied array will not be modified.

// // Example :
// let arr1 = [1, 2, 3];
// let arr2 = JSON.parse(JSON.stringify(arr1));
// arr1.push(4);
// console.log(arr2); // [1, 2, 3]
// console.log(arr1); // [1, 2, 3, 4]
// arr2.push(5);
// console.log(arr1); // [1, 2, 3, 4]
// console.log(arr2); // [1, 2, 3, 5]
// arr1[0] = 99;
// console.log(arr2); // [1, 2, 3, 5]
// console.log(arr1); // [99, 2, 3, 4] 

// // Basically arrays in javascript give us shallow copy, ts means that  if we  refer the value of arr1 to arr2, then any 
// // change in arr1 will be reflected in arr2 but if we change in arr2 it will not shows any change in arr1 because arr2 is a 
// // copy of arr1 and it is not a reference to arr1. but if we change in arr1 then it will be reflected in arr2 because arr2 is
// //  a reference to arr1. so if we want to avoid this then we can use deep copy.

// // Deep copy is a technique where we create a copy of an array and then we copy the elements of the original array to the new array.
// //  so if we change in the original array then it will not be reflected in the new array. so we can use deep copy to avoid the changes 
// // in the original array. 

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // Sparse Array ;

// // A sparse array is an array that has a mix of defined and undefined elements.
// // Sparse arrays are useful when you need to represent a large array with a lot of missing values.
// // Instead of having values at every position  from index 0 to length - 1, there are gaps (holes).
// // Sparse arrays are also known as "sparse arrays" or "sparse lists".

// // example ;
// let arr =[1,2,3,4,5];
// console.log(arr.length); // 5
// delete arr[2];
// console.log(arr); // [1, 2, undefined, 4, 5]
// console.log(arr.length); // 5

// //  Here is an example in which i use "delete" keyword to  make the  index 2 empty,
// //  but the length of the array is still 5. 
// //  So the length of the array is not the number of elements in the array, it is
// //  the highest index of the array plus one.
// //  After deleting the value from index 2 the  index 2 is now empty nd the arr become sparse array ;

// // another example ;

// let arr1 =[];
// arr1[10] = 10;
// console.log(arr1.length); // 11
// console.log(arr1); // [ <10 empty items> , 10 ]

// //  So now i create another sparse array by  only assigning  value to the index 10 and all previous index from 0 to 9 are still 
// // empty  and the length of the array is 11.

//-------------------------------------------------------------------------------------------------------------------------------------------------

// //  Sparse VS Undefined ;

// // there is a common interview question ;
// //  "What is the difference between undefined and sparse arrays in JavaScript?"
// //  The answer is that undefined and sparse arrays are two different things.
// //  undefined is a value that is assigned to an array element when it is not initialized.
// //  sparse arrays are arrays that have a mix of defined and undefined elements.
// //  So, undefined is a value that can be assigned to an array element, while sparse arrays
// //  are a type of array that can have undefined elements.

// // Example ; 

// let arr1 = [undefined];
// let arr2 = [];

// arr2[0] = undefined; // explicitly set

// console.log(0 in arr1); // true  → index exists, value is undefined
// console.log(0 in arr2); // true

// let arr3 = [];
// arr3[5] = 42;
// console.log(0 in arr3); // false → index 0 doesn't exist (hole)
// console.log(5 in arr3); // true → index 5 exists, value is 42


// //  In this example  the arr2[0]  shows true  because  at index 0 in arr1  is assign  a  value "undefined" and similarly 
// //  in arr2  at index 0 is also assign a value "undefined"  so
// //  the 0 in arr1 and 0 in arr2 both shows true.
// //  But in arr3  at index 0 is not assign any value so it shows false
// //  and at index 5 is assign a value 42 so it shows true.
// //  So, in this example, arr1 and arr2 are not sparse arrays, but arr
// //  3 is a sparse array, and  show false when  trying to access the value of 0 index because its a hole
// // and indexes from 0 to 4  does'nt exit 

// //  So, undefined is a value that can be assigned to an array element, while sparse arrays
// //  are a type of array that can have undefined elements.

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// // // NOTE ! 
// // //If an index was never assigned (a hole), 0 in arrX is false.
// // //Assigning to a far index (like arr3[5] = 42) creates holes for intermediate indices (0–4), and length becomes 6.
// // //Assigning to an index that was never assigned (like arr3[0] = 42
// // // does not create holes for intermediate indices (0–4), and length becomes 1.

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// // Why It Matters ?

// // 1. Sparse arrays can cause performance issues because JS engines can’t optimize them as well as dense arrays.


// // Some methods skip empty slots:
// // example
// // let arr = [ , 2, , 4];
// // arr.forEach(x => console.log(x)); // prints 2 and 4 only


// // Some methods treat empty slots as undefined:
// // example ;
// // console.log([...arr]); // [undefined, 2, undefined, 4]



// //-------------------------------------------------------------------------------------------------------------------------------------------------

// // Important distinction:

// //  arr[i] === undefined does not tell you whether a slot is a hole or the value undefined was explicitly set.
// //  Use i in arr or arr.hasOwnProperty(i) to check existence.

// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // ARRAY METHODS :

// // 1. Array.prototype.forEach()
// // 2. Array.prototype.map()
// // 3. Array.prototype.filter()
// // 4. Array.prototype.reduce()
// // 5. Array.prototype.every()
// // 6. Array.prototype.some()
// // 7. Array.prototype.indexOf()
// // 8. Array.prototype.lastIndexOf()
// // 9. Array.prototype.includes()
// // 10. Array.prototype.find()
// // 11. Array.prototype.findIndex()
// // 12. Array.prototype.keys()
// // 13. Array.prototype.values()
// // 14. Array.prototype.entries()
// // 15. Array.prototype.copyWithin()
// // 16. Array.prototype.fill()
// // 17. Array.prototype.flat()
// // 18. Array.prototype.flatMap()
// // 19. Array.prototype.of()
// // 20. Array.prototype.from()
// // 21. Array.prototype.concat()
// // 22. Array.prototype.slice()
// // 23. Array.prototype.splice()
// // 24. Array.prototype.unshift()
// // 25. Array.prototype.pop()
// // 26. Array.prototype.push()
// // 27. Array.prototype.shift()
// // 28. Array.prototype.reverse()
// // 29. Array.prototype.sort()
// // 30. Array.prototype.join()
// // 31. Array.prototype.toLocaleString()
// // 32. Array.prototype.toString()
// // 33. Array.prototype.toLocaleString()
// // 34. Array.prototype.join()
// // 35. Array.prototype.concat()
// // 36. Array.prototype.slice()
// // 37. Array.prototype.splice()

// //-------------------------------------------------------------------------------------------------------------------------------------------------

// // Slice vs Splice :

// // 1. Slice is used to get a subset of an array.
// // 2. Splice is used to add or remove items from an array.
// // 3. Slice does not change the original array.
// // 4. Splice changes the original array.
// // 5. Slice returns a new array.
// // 6. Splice returns the removed items.
// // 7. Slice is used for reading data.
// // 8. Splice is used for modifying data.
// // 9. Slice is used for getting a subset of an array.
// // 10. Splice is used for adding or removing items from an array.

// // example :

// // let arr = [1, 2, 3, 4, 5];
// // let slicedArr = arr.slice(1, 3); // [2, 3]
// // console.log("sliced array ",slicedArr); // [2, 3]    
// // console.log("original array after slice ",arr); // [1, 2, 3, 4, 5]
// // let splicedArr = arr.splice(1, 2); // [2, 3]
// // console.log("Spliced Array",splicedArr); // [2, 3]
// // console.log("Original array after splice ",arr); // [1, 4, 5]



// //-------------------------------------------------------------------------------------------------------------------------------------------------

// // concat and spread 

// let marvel_heroes =["thor","ironMan","SpiderMan"];
// let dc_heroes = ["superMan","flash","batman"];

// let AllHeroes = marvel_heroes.concat(dc_heroes);
// console.log("All Heroes using Concat",AllHeroes); 

// let allHeroes =["All heroes using Spread ",...marvel_heroes ,...dc_heroes];
// console.log(allHeroes);


// // both are similar but programmer prefer to use spread operator 
// // because it is more readable and easy to understand.
// // also spread operator is more flexible than concat method.
// // spread operator can be used with any data type like array, object etc.
// // but concat method is only used with array.
// // spread operator can be used with rest parameter in function.
// // spread operator can be used with destructuring in function.
// // spread operator can be used with object literals.
// // spread operator can be used with array literals.



// //-------------------------------------------------------------------------------------------------------------------------------------------------

// // flat() method;
// // flat() method is used to create a new array with all sub-array elements concatenated into it recursively
// // up to the specified depth.

// // example :
// let arr1 = [1,2,3,[4,5,6],7,[5,6,[7,8,[9]]]];
// let flatArr = arr1.flat(4); // we can set the depth of array  normalizing in parameter and also set infinity if we don't know the how many 
// //are in array .
// let flatArrUsingInfinity = arr1.flat(Infinity);
// console.log("flat array using infinity",flatArrUsingInfinity);
// console.log("flat array",flatArr); // [1,2,3,4,5,6,5,6,7,8,9] 


// //-------------------------------------------------------------------------------------------------------------------------------------------------


// // isArray() method ;
// // isArray() method is used to check if the value is an array or not.
// // it returns true if the value is an array otherwise it returns false.
// // example :
// let arr = [1,2,3];
// let newArr = [1,2,3];
// let obj = {a:1,b:2,c:3};
// let str = "hello";
// console.log(Array.isArray(arr)); // true

// // conversion into array ;

// // from() method ;
// // from() method is used to convert an array-like object into an array.
// // it takes an array-like object as an argument and returns an array.
// // example :
// console.log(Array.isArray("SamiAfzal"));
// let arr4 =console.log(Array.from("SamiAfzal"));


// // NOTE ! :
// console.log(Array.from({name:"SamiAfzal"})); // return undefined Why ? it is an interesting case for interview point of view 


// // of() method ;
// // of() method is used to convert an iterable into an array.
// // it takes an iterable as an argument and returns an array.
// // example :
//     let iterable = [1,2,3];
//     let arr2 = Array.of(1,2,3);
//     console.log(arr); // [1,2,3]


// // example :
// let score1 = 200 ;
// let score2 = 300 ;
// let score3 = 400 ;
// let score4 = 500 ;
// let score5 = 600 ;

// console.log(Array.of(score1,score2,score3,score4,score5));
// // [200,300,400,500,600] ;


// //-------------------------------------------------------------------------------------------------------------------------------------------------


// //  adding And removing elements ;

// // 1. push() method ; add one or more  element to the end   of array 
// // example :
// let arr = [1,2,3];
// console.log(arr.push(4)); // 4
// console.log(arr); // [1,2,3,4]


// // 2. pop() method ; remove element from the end  from array 
// // example :    
// let arr1 = [1,2,3];
// console.log(arr.pop()); // 3
// console.log(arr); // [1,2]

// // 3. unshift() method :  add one or more element to the beginning of the array
// // example :
// let arr3 =[1,2,3]
// console.log(arr3.unshift(0)); // [0,1,2,3]


// // 4. shift() method ; remove element from the beginning of the array;
// // example :
// console.log(arr3.shift());
// // [1,2,3]


// //-------------------------------------------------------------------------------------------------------------------------------------------------



// Finding Elements :

// 1. indexof() ;  Returns the first index of a specified element (or -1 if not found). it is case sensitive ( "Apple" != "apple" )
// example : 
// let arr = [1,2,3,4,5];
// console.log(arr.indexOf(3)); // 2

// 2. lastindexof()l : Returns the last index of a specified element.
// example :
// let arr = [1,2,3,4,5];
// console.log(arr.lastIndexOf(3)); // 2

// 3.include(); it return true if the element exits , else false ;
// example :
// let arr = [1,2,3,4,5];
// console.log(arr.includes(3)); // true
// console.log(arr.includes(6)); // false


//  a

// // Transforming Array ;

// // 1. map() :  Creates a new array by applying a function to each element.Does NOT modify original array.
// // example :
// let prices = [100, 200, 300];
// let discounted = prices.map(price => price * 0.9);
// console.log(discounted); // [90, 180, 270]
// console.log(prices); // [100, 200, 300]


// // 2. filter() ; Create a new array with only element  who passed the condition.
// // example :
// let numbers = [1, 2, 3, 4, 5];
// let even = numbers.filter(num => num % 2 === 0);
// console.log(even); // [2, 4]
// console.log(numbers); // [1, 2, 3, 4, 5]


// // 3. reduce() : Reduces the array to a single value (sum, total, object, etc.). 
// // example :
// let numbers = [1, 2, 3, 4, 5];
// let sum = numbers.reduce((acc, current) => acc + current, 0);
// console.log(sum); // 15



// // 4. foreach(); looping over every element in array and don't return any value 
// // example :
// let names = ["Ali", "Sara", "John"];
// names.forEach(name => console.log(`Hello, ${name}`));
// Hello, Ali



// //-------------------------------------------------------------------------------------------------------------------------------------------------


// // Sorting And reversing array 


// // sort() ;Sorts elements as strings by default. Custom sort needed for numbers.
// // example :
// let numbers1 = [5, 2, 8, 1, 9];
// numbers.sort((a, b) => a - b);
// console.log(numbers); // [1, 2, 5, 8, 9]


// // reverse() ; reverse the array order in place 
// // example :
// let numbers = [1, 2, 3, 4, 5];
// numbers.reverse();
// console.log(numbers); // [5, 4, 3, 2, 1]



//-------------------------------------------------------------------------------------------------------------------------------------------------

// Extracting and combining 

//  slice();  Extracts part of an array without modifying it. 
// example :
// let numbers = [1, 2, 3, 4, 5];
// let slice = numbers.slice(1, 3);
// console.log(slice); // [2, 3]


// splice() ; Adds/removes/replaces elements in place. 
// example :
// let numbers = [1, 2, 3, 4, 5];
// numbers.splice(1, 2, 10, 20);
// console.log(numbers); // [1, 10, 20, 4, 5] 

// concat();     Merges arrays into a new one.
// example :
// let numbers1 = [1, 2, 3];
// let numbers2 = [4, 5, 6];
// let merged = numbers1.concat(numbers2);
// console.log(merged); // [1, 2, 3, 4,5, 6]



// //-------------------------------------------------------------------------------------------------------------------------------------------------

// let movies = ["dark","animal","asur"];
// movies.push("mandala murders")
// movies.push("Rock star")
// movies.push("game of thrones")

// movies.pop();

// console.log(movies);

// //-------------------------------------------------------------------------------------------------------------------------------------------------

// let task = [];
// task.push("task1")
// task.push("task2")
// task.push("task3")
// task.push("task4")
// task.push("task5")
// task.pop();
// task.pop();

// console.log(task);

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// let friends = ["saad","ahmad","aqib"]
// friends.unshift("fawad")
// friends.shift()

// console.log(friends);

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// let queue = []
// queue.unshift("person1","person2","person3");
// queue.shift();
// queue.shift();

// console.log(queue);

// //-------------------------------------------------------------------------------------------------------------------------------------------------


// let  favoriteFood = ["pizza","Steak"," Biryani"];
// favoriteFood.join("|");
// console.log(favoriteFood.includes("pizza"));
// console.log(favoriteFood);

// //-------------------------------------------------------------------------------------------------------------------------------------------------

// let students = ["Ali", "Sara", "Hassan", "Ayesha", "Bilal"];

// students.join(",");
// console.log(students.includes("Ayesha"));
// console.log(students.includes("Zara"));
// console.log(students);


// //-------------------------------------------------------------------------------------------------------------------------------------------------


// let programmingLanguages =["Javascript","Python","C++","Typescript"]
// console.log(programmingLanguages.indexOf("Javascript"));
// console.log(programmingLanguages.slice(0,3));


// //-------------------------------------------------------------------------------------------------------------------------------------------------

// let cart = ["laptop", "phone", "tablet", "camera", "headphones"];
// console.log(cart.indexOf("camera"));
// console.log(cart.slice(1,4));


// //-------------------------------------------------------------------------------------------------------------------------------------------------


// let devices = ["laptop","tablet","phone","camera"]
// console.log(devices.splice(1,1));
// console.log(devices.splice(1,0,"SmartPhone"));
// console.log(devices);



// let devices1 = ["TV","printer"]


// console.log(devices.concat(devices1));

// //-------------------------------------------------------------------------------------------------------------------------------------------------

// let courses = ["HTML", "CSS", "JS", "Python", "C++"];

// console.log(courses.splice(3,1));

// console.log(courses);

// console.log(courses.splice(3, 0, "React", "Node.js"));




// let courses1 = ["SQL", "MongoDB"]


// console.log(courses.concat(courses1));

// //-------------------------------------------------------------------------------------------------------------------------------------------------




