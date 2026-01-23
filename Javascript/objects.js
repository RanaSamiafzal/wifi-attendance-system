// // Objects : 

// //  the  objects are the collection of data in  which we have key value paired 
// //  the objects are also known as associative arrays or dictionaries
// //  the objects are mutable in nature
// //  the objects are used to store the data in the form of key value pairs
// // objects are referenced type , variable store a reference (memory location) o the object   

// //-------------------------------------------------------------------------------------------------------------------------------------------------

// // Why we used objects ? we can also stored data in array ;
// //  the main reason is that we can access the data by using key instead of index
// //  the objects are more flexible than arrays
// //  the objects are more readable than arrays
// //  the objects are more maintainable than arrays
// //  the objects are more scalable than arrays
// //  the objects are more efficient than arrays
// //  the objects are more secure than arrays
// //  the objects are more reliable than arrays
// //  the objects are more robust than arrays


// //----------------------------------------------------------------------------------------------------------


// //  Objects creation : 
// //  we can create objects in two ways
// //  1. using object literal : let obj = {} ;
// //  2. using object constructor : Object.create() ;  singleton : 


// 1️⃣ Object literal (most common)
// const person = {
//     name: "Ali",
//     age: 25
// };

// // 2️⃣ Using new Object()
// const person2 = new Object();
// person2.name = "Sara";
// person2.age = 30;
// console.log(person2);


// // 3️⃣ Using Object.create()
// const proto = { type: "Human" };
// const person3 = Object.create(proto);
// person3.name = "Ahmed";
// console.log(person3);
// console.log(proto);



// // 4️⃣ Using a constructor function
// function Person(name, age) {
//     this.name = name;
//     this.age = age;
// }
// const person4 = new Person("John", 35);
// console.log(person4);


// // 5️⃣ Using a class
// class PersonClass {
//     constructor(name, age) {
//         this.name = name;
//         this.age = age;
//     }
// }
// const person5 = new PersonClass("Emma", 28);
// console.log(person5);






// // example :

// let employee = {
//     name : "John",
//     age : 25,
//     salary : 5000,
//     address : {
//         street : "street1",
//         city : "city1",
//         state : "state1"
//         },
//     isLoggedIN : false,
// }

// //----------------------------------------------------------------------------------------------------------

// //  accessing the data in object :
// //  we can access the data in object by using dot notation or bracket notation
// //  dot notation : employee.name
// //  bracket notation : employee["name"]

// //  example :
// console.log(employee.name) ;
// console.log(employee["name"]) ;


// //  DOT NOTATION  VS   SQUARE BRACKET NOTATION  


// // Dot : 

// // Fastest and most common.
// // Property name must be a valid JavaScript identifier (no spaces, starts with letter/underscore/$, no special characters).


// // Square : 

// // Allows dynamic property access (when the property name is stored in a variable).
// // Necessary if the property name contains spaces, special characters, or starts with a number.
// // Slower than dot notation (but difference is negligible in most apps).


// // example :

// const user = {
//     name: "Aisha",
//     age: 22,
//     "favorite color": "Blue"
// };

// console.log(user.name); // Dot notation - Works ✅
// console.log(user["favorite color"]); // Square bracket - Works ✅

// let prop = "age";
// console.log(user[prop]); // Dynamic property access ✅

// console.log(user.prop); // ❌ undefined (prop is a variable, not the actual key)




// //----------------------------------------------------------------------------------------------------------

// //  modifying the data in object :
// //  we can modify the data in object by using dot notation or bracket notation
// //  dot notation : employee.name = "John1"
// //  bracket notation : employee["name"] = "John1"
// //  example :
// employee.name = "John1" ;
// console.log(employee.name) ;
// employee["name"] = "John1" ;
// console.log(employee["name"]) ;

// //----------------------------------------------------------------------------------------------------------

// //  deleting the data in object :
// //  we can delete the data in object by using delete keyword
// //  example :
// delete employee.name ;
// console.log(employee.name) ;
// //  output : undefined

// //----------------------------------------------------------------------------------------------------------

// //  deleting the property from nested object :
// //  we can delete the property from nested object by using delete keyword
// //  example :
// delete employee.address.street ;
// console.log(employee.address) ;
// //  output : { city : "city1", state : "state1" }



// //----------------------------------------------------------------------------------------------------------

// // NOTE ! :
// // 1.  we can't delete the property from object if it's not defined
// // 2.  we can also use the hasOwnProperty() method to check if the object has
// //     the property or not
// // 3 . there is a data type in javascript is symbol so we can also add the symbol to the objects 
// //    there is an interview question in which they asked to add an symbol to their objects 

// // example :

// let mySymbol = Symbol("Key1");
// let employee = {

//         name : "John",
//         mySymbol : "key1",
//         age : 25,
//         salary : 5000,
//         address : {
//             street : "street1",
//             city : "city1",
//             state : "state1"
//             },
//         isLoggedIN : false,
//     } 

//    console.log(employee.mySymbol);
//    console.log(typeof employee.mySymbol);
// // we can access the symbol by these general key value accessing way but if we check its type it shows string
// // why it shows shows string even i accessed the symbol :
// // for overcome this issue we use square bracket for adding symbol into the objects  and also used it for logging 


 // // NOW Correct way to add symbol is :

// let mySymbol1 = Symbol("Key1");
// let employee1 = {
//     name : "John",
//     [mySymbol1] : "key1",
//     age : 25,
//     salary : 5000,
//     address : {
//         street : "street1",
//         city : "city1",
//         state : "state1"
//         },
//     isLoggedIN : false,
// } 
// console.log(employee1[mySymbol1]);
// console.log(employee1[mySymbol1] === "key1");
// console.log(employee1); // now it shows    [Symbol(Key1)]: 'key1' 





// //----------------------------------------------------------------------------------------------------------

// // object.freeze() ;
// // it is used to freeze the object so no one can change their properties , if someone try to change it 
// // it remain same and don't show any error 
// // it is used to prevent the object from being changed
// // it is used to make the object immutable
// //  example :
// let obj = {
//     name : "John",
//     age : 25,
//     salary : 5000,
// }
// Object.freeze(obj);
// obj.name = "Sami";
// console.log(obj.name); // it will print John 



// //----------------------------------------------------------------------------------------------------------

// // Adding Function to objects 
// // we can add function to the object using dot notation or square bracket notation
// // example :
// let obj = {
//     name : "John",
//     age : 25,
//     salary : 5000,
//     address : {
//         street : "street1",
//         city : "city1",
//         state : "state1"
//         },
//     isLoggedIN : false,
// }
// obj.greetingOne = function(){
//     console.log("Hello");
// }

// obj.greetingTwo = function(){
//     console.log(`Hello, ${this.name}`);
//     }


// console.log(obj.greetingOne);
// console.log(obj.greetingOne());

// console.log(obj.greetingTwo());



// // NOTE ! 


// //  normally we access objects key using dot notation like (obj.email) but sometime we don't have a choice so 
// we have  used the  square bracket for accessing the objects keys ;

// // Question  what is the difference between dot notation and square bracket in objects accessing :
// // Answer :
// // dot notation is used when we know the key name at compile time   
// // square bracket notation is used when we don't know the key name at compile time


// //----------------------------------------------------------------------------------------------------------


// // Object methods 

// const obj = { a: 1, b: 2 };

// // Get all keys
// console.log(Object.keys(obj)); // ["a", "b"]

// // Get all values
// console.log(Object.values(obj)); // [1, 2]

// // Get key-value pairs
// console.log(Object.entries(obj)); // [["a", 1], ["b", 2]]

// // Merge objects
// const obj2 = { c: 3 };
// const merged = Object.assign({}, obj, obj2);
// console.log(merged); // { a: 1, b: 2, c: 3 }

// // Check property
// console.log(obj.hasOwnProperty("a")); // true
// console.log(obj.hasOwnProperty("c")); // false


// //----------------------------------------------------------------------------------------------------------


// //  SINGLETON  OJECT  VS  SIMPLE OBJECT :
// //  SINGLETON OBJECT IS USED WHEN WE WANT TO CREATE ONLY ONE INSTANCE OF AN OBJECT IN OUR
// //  APPLICATION AND WE WANT TO ACCESS THAT INSTANCE FROM ANYWHERE IN OUR APPLICATION
// //  SIMPLE OBJECT IS USED WHEN WE WANT TO CREATE MULTIPLE INSTANCE OF AN OBJECT IN OUR
// //  APPLICATION AND WE WANT TO ACCESS THAT INSTANCE FROM ANYWHERE IN OUR APPLICATION

// // example : simple object :
// // const user = { name: "John", age: 30 };
// // const user2 = { name: "Jane", age: 25 };
// // console.log(user); // { name: "John", age: 30 }
// // console.log(user2); // { name: "Jane", age: 25 }
// // console.log(user === user2); // false
// // console.log(user !== user2); // true
// // console.log(user === user); // true




// //  SINGLETON OBJECT IS USED WHEN WE WANT TO SHARE DATA BETWEEN DIFFERENT PARTS OF
// //  APPLICATION AND WE WANT TO ACCESS THAT DATA FROM ANYWHERE IN OUR APPLICATION
// //  SIMPLE OBJECT IS USED WHEN WE WANT TO CREATE A SIMPLE OBJECT THAT CONTAINS SOME
// //  DATA AND WE WANT TO ACCESS THAT DATA FROM ANYWHERE IN OUR APPLICATION

// // example : singleton object :

// const Database = (function(){
//     let instance;
    
//     function connect(){
//         console.log("Connecting to DB...");
//         return { status: "Connected" };
//     }
    
//     return {
//         getConnection: function(){
//             if(!instance){
//                 instance = connect();
//             }
//             return instance;    
//         }
//     };
// })();

// const db1 = Database.getConnection();
// const db2 = Database.getConnection();

// console.log(db1 === db2); // true (same connection object)
// console.log(db1.status); // "Connected"


// // In real applications, Singleton is useful for logging services, app configuration, 
// //  caching, or DB connections — where having multiple instances would cause conflicts.

// //----------------------------------------------------------------------------------------------------------


// Nested objects :
// //  A nested object is an object that contains another object as its property
// //  We can access the nested object using the dot notation or the bracket notation
// //  We can also use the spread operator to create a new object that contains the nested object
// //  We can use the Object.keys() method to get an array of the keys of the
// //  nested object
// //  We can use the Object.values() method to get an array of the values of the
// //  nested object

// // example : 

// const company = {
//     name: "TechCorp",
//     address: {
//         street: "123 Main St",
//         city: {
//             lahore :{
//                 area1 : "Gulberg",
//                 area2 : "cantt"
                
//             },
//             karachi : {
//                 area1 : "DHA",
//                 area2 : "Clifton"
//             }
//         }
//     }
// };
// console.log(company.address.city); // "Karachi"
// console.log(company["address"]["street"]); // "123 Main St"

// const { address } = company;
// console.log(address.street); // "123 Main St"
// console.log(address.city); // "Karachi"

// console.log(company.address.city?.karachi.area1);
// console.log(company["address"]["city"]["lahore"]["area2"]); 

// //----------------------------------------------------------------------------------------------------------

// //  merging objects ;
// //  //  We can merge two objects using the spread operator
// //  //  We can also use the Object.assign() method to merge two objects
// //  //  We can use the Object.keys() method to get an array of the keys of
// //  //  the objects to be merged

// // example : 
// let obj1 = {a:1 , b:2 , c:3} 
// let obj2 = {d:4 , e:5 ,f:6}

// // const obj3 = {obj1 , obj2 };
// // console.log(obj3);  

// // NOTE ! : 

// // in this example  i create two object and then stored them into third obj in general way 
// // but it will shows and object which have  object1 and object2  with their key pair value
// // { obj1: { a: 1, b: 2, c: 3 }, obj2: { d: 4, e: 5, f: 6 } }
// //  but i want only key pair value 

// // SO, now i use  Object.assign() ;



// const obj3 = Object.assign(obj1 ,obj2 ); 
// const obj4 = Object.assign({}, obj1 ,obj2);   // in this case the result is same but  
// //  {}  it is the target and the  object 1 and object 2 are the source  it means that 
// // the  Object,assign takes two parameter one is target and the other is source 


// console.log(obj3); //  { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }
// console.log(obj4); // { a: 1, b: 2, c: 3, d: 4, e: 5, f: 6 }

// // in both logs  result are same 



// // Using Spread operator for merging objects ;

// let OBJECT1 = { name: "Sami"};
// let OBJECT2 = { age: 21};
// let OBJECT3 = { occupation: "Software Engineer"};
// let OBJECT4 = { ...OBJECT1 , ...OBJECT2 , ...OBJECT3 }; // using spread

// console.log(OBJECT4);
// // { name: 'Sami', age: 21, occupation: 'Software Engineer' }


// //----------------------------------------------------------------------------------------------------------



// // sometime the data is coming from database in the following form and want to access :

// let employees = [
//     { 
//          name : "sami",
//          age : 21,
//          position : "video editor"
//     }
//     {
//         name : "Fawad",
//         age : 33,
//         position : "Manager and Photo editor"
//     }
//     {
//         name : "Aaqib",
//         age : 32,
//         position : " lead Video editor"
//     }
// ]

// console.log( employees[0].name); // sami
// console.log( employees[1].age); // 33
// console.log( employees[2].position); // lead Video editor

// // this is the common way we use to access tbe objects when its in the array. 



// //----------------------------------------------------------------------------------------------------------





// let object = {
//         name : "John",
//         age : 25,
//         salary : 5000,
//         address : {
//             street : "street1",
//             city : "city1",
//             state : "state1"
//             },
//         isLoggedIN : false,
//     }


// console.log(Object.keys(object));
// console.log(Object.values(object));
// console.log(Object.entries(object));
// console.log(Object.entries(object));

// // we noticed that when we apply the  object.keys() method it will combined all keys in an array 
// // and display us So, then  we also apply loop on that keys of array and used on many things 

// // some time we apply loop onto the array of objects and  at the end the final result 
// // doest not exits 
// // So, for overcome this problem we use another method called hasownproperty()

// console.log(object.hasOwnProperty('class')); // false 
// console.log(object.hasOwnProperty('name')); // true


// //----------------------------------------------------------------------------------------------------------

// // de structuring Objects :
// // de structuring is a way to extract the values from the object and assign them to the variables

// // example: 

// let workers = {
//     workerName : "Sami",
//     workerAge : 25,
//     workerSalary : 5000,
//     workerAddress : {
//         street : "street1",
//         city : "city1",
//         state : "state1"
//         }
// }
// const {workerName:name ,workerAddress:address} = workers ;  // we can also  change the name  property key  
// // when accessing using  de structuring . 
// console.log(name);
// console.log(address);


// // swapping using de structuring 

// let x = 1 , y = 2 ;
// [x , y] = [y , x]
// console.log(x);
// console.log(y);
// // we can also swap the values of two variables using the array destructuring method

