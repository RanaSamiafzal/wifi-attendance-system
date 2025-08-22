// What is the difference between let and var in terms of scope? :

// var :
// Scope: Function-scoped (or globally scoped if declared outside a function).
// Redeclaration: ✅ Allowed in the same scope.
// Hoisting: Moves to the top of the scope but initialized as undefined.
// Example:
// var a = 10;
// var a = 20; // ✅ no error
// console.log(a); // 20
// 🔑 let:
// Scope: Block-scoped { }.
// Redeclaration: ❌ Not allowed in the same scope.
// Hoisting: Also hoisted, but in the "temporal dead zone" (can’t be accessed before declaration).
// Example:
// let b = 10;
// let b = 20; ❌ Error: Identifier 'b' has already been declared



// // //-------------------------------------------------------------------------------------------------------------------------------------------------


// Why should we use const when declaring arrays/objects if they can still be changed? :

// const with arrays/objects
// When you declare an array or object with const, the reference (memory address) is fixed.
// That means you cannot reassign the whole array or object to something new.
// But you can still modify its contents, because the reference stays the same.
// ✅ Example:
// const arr = [1, 2, 3];
// You can change elements
// arr.push(4); 
// console.log(arr); // [1, 2, 3, 4]
// ❌ But you cannot do this:
// arr = [5, 6, 7]; 
// Error: Assignment to constant variable
// 👉 So: const locks the reference, not the internal values.



//-------------------------------------------------------------------------------------------------------------------------------------------------




// What does typeof null return in JavaScript and why is it considered a bug? 

// null type in JavaScript :
// null is a primitive value that represents “nothing” or “empty value.”
// But if you check with typeof null, it gives:
// console.log(typeof null); // "object"

// ⚡ Why?
// This is actually a long-standing bug in JavaScript (from the very first implementation in 1995).
// In early JS, values were stored as binary “tags.”
// Objects had a tag of 0.
// null was also represented internally as 0 (null pointer).
// So typeof null mistakenly returns "object".
// 👉 Officially it’s considered a bug, but kept for backward compatibility.

// ✅ Correct understanding:
// null is its own primitive type.
// typeof null === "object" → just a historical bug.


