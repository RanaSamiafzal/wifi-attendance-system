// DATE AND TIME 

// JavaScript has a built-in Date object that allows you to work with dates and times.
// When you create a Date object, it stores: Year, Month, Day, Hour, Minute ,Second ,Millisecond
// ⚡ Internally it stores time as milliseconds since January 1, 1970 UTC (the Unix Epoch).

var myDate = new Date();
// console.log(myDate.toString());
// console.log(myDate.toTimeString());
// console.log(myDate.toDateString());
// console.log(myDate.toISOString());
// console.log(myDate.toJSON());
// console.log(myDate.toLocaleString());
// console.log(myDate.toLocaleTimeString());

console.log(typeof myDate);

// var myCreatedDate = new Date(2025,5,2);
// var myCreatedDate1 = new Date(2025,5,2 , 6 , 15 ,10);
// var myCreatedDate1 = new Date("2025-08-14");
// var myCreatedDate1 = new Date("01-14-2025");

// console.log(myCreatedDate1.toLocaleString());
// console.log(myCreatedDate.toDateString());
// console.log(myCreatedDate1.toLocaleString());

let myTimeStamp = Date.now();
// console.log(myTimeStamp);  //  
// console.log(myCreatedDate1.getTime()); //  milliseconds
// console.log(Math.floor(Date.now()/1000));  // if we want to  time in seconds 
// console.log(Math.floor(Date.now()/1000/60));  // if we want to  time in minutes 
// console.log(Math.floor(Date.now()/1000/60/60));  // if we want to time in hours 

// console.log(myDate.getDate());
// console.log(myDate.getDay());
// console.log(myDate.getMonth() + 1);
// console.log(myDate.getFullYear());
// console.log(myDate.getHours());
// console.log(myDate.getMinutes());
// console.log(myDate.getSeconds());
// console.log(myDate.getMilliseconds());
// console.log(myDate.getTime());
// console.log(myDate.getTimezoneOffset());


// console.log(myDate.toString());

// there is an interesting thing in  toLocaleString() method , it allows us to more
// customize the output of the date object

/* These `console.log` statements are using the `toLocaleString()` method to format the date and time
output in different ways: */
// console.log(myDate.toLocaleString( 'default',{year: 'numeric', month:"long", weekday:'long' , day: '2-digit'}));
// console.log(myDate.toLocaleString('en-US', {year: 'numeric', month: 'numeric', day: 'numeric', hour: '2-digit', minute: 'numeric', second:'numeric'}));
// console.log(myDate.toLocaleString('en-US', {year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second:'numeric', hour12: true}));

//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// console.log("Complete Date and time format using toLocaleString() Method is = ",myDate.toLocaleString('en-US', {
//     timeZone: 'Asia/Karachi', // ✅ Correct IANA name
//     year: 'numeric',
//     month: 'long',
//     weekday: 'long',
//     day: '2-digit',
//     hour: '2-digit',
//     minute: '2-digit',
//     second: '2-digit',
//     hour12: true // ✅ AM/PM format
// }));

// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------


// // example :

// // create a function for  countDown Timer  for how much time is left in 2026 .


// function countDown(targetData){
//    let now = new Date();
//    let diff = targetData - now ;
//    let days = Math.floor(diff/1000/60/60/24);
//    let hours = Math.floor(diff/1000/60/60)%24;
//    let minutes = Math.floor(diff/1000/60)%60;
//    let seconds = Math.floor(diff/1000)%60;
//    console.log(`Time Left is ${days} days ${hours} hours ${minutes} minutes ${seconds} seconds`);
// }
// // call the function
// let newYear = new Date("2026-01-01T00:00:00");
// countDown(newYear);
// console.log(newYear);  // output : 2026-01-01T00:

// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------



// // Example  Digital CLock




// setInterval(() => {
//     let now = new Date(); // Current date and time
//     let time = now.toLocaleTimeString(); // Convert to "HH:MM:SS" format
//     console.log(time);
// }, 1000);



// 🔹 Step-by-step explanation:
// setInterval(..., 1000)
// Runs the function every 1000 milliseconds (1 second) → perfect for clocks.
// new Date()
// Gets the current time every second.
// toLocaleTimeString()
// Converts the date object into a human-readable time format based on your computer’s settings.
// console.log(time)
// Displays the live time every second.
// 💡 This is basically how digital clocks on websites work.


// //-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------




// // Example 3: Logging timestamps in a chat app



// function logMessage(msg){
//     let now = new Date(); // Get the current date & time
//     let timestamp = now.toLocaleString(); // Convert to readable date+time
//     console.log(`[${timestamp}] ${msg}`);
// }

// logMessage("User joined the chat");
// logMessage("User sent a message");


// // 🔹 Step-by-step explanation:
// // logMessage(msg)
// // A function that takes a message and prints it along with the current time.
// // toLocaleString()
// // Gives both date + time in a format like "8/9/2025, 4:25:14 PM".
// // Template string ([${timestamp}] ${msg})
// // Combines the timestamp and the message inside [].
// // Usage in real life
// // This is how chat apps like WhatsApp or Discord show: [8/9/2025, 4:25 PM] User joined the chat


//-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------

