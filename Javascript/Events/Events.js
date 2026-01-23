


// document.getElementById('river').onclick = function () {
//     alert(`river was clicked`);
// }

// generally we don't prefer on click  because it don't allow the propagation
// ability 




// other ways for or approach for accessing element 

// document.getElementById('river').addEventListener('click',function(){
//     console.log(`owl was clicked  again`);
// })



// document.getElementById('river').addEventListener('click',function(e){
//     console.log(e);
// },false)

// we normally  got two type of events he browser events and environment events

// interview Question : when click on screen  find out te width and height of window 
//                        or which timestamp it clicked ,

//  some time they asked create a div and when clicked anywhere in the div then  it 
// creates circle on that clicked point 




// Events Propagation ; 
 // two type of events propagation are : 
    // 1. events bubbling    (this is commonly used )
    // 2. events capturing 



// document.getElementById('images').addEventListener('click' ,function(e) {
//     console.log(`clicked inside the ul`);
    
// })
// document.getElementById('owl').addEventListener('click' ,function(e) {
//     console.log(` owl clicked`);
// })


// when clicked on owl image  the console show the the owl clicked first and then show the
// clicked inside the ul, this is called event bubbling 
// it means it star from  bottom to top  or  from inside to outside when we set the third
// parameter of the addEventListener to false however it is  set false by default 

// BUT 


// when we set the third parameter to  true then it starts from top to bottom or from outer to inner
// it is called event capturing 


// NOTE ! 
//       Also we can  stop the bubbling of event so we can use  stoppropagation 




// document.getElementById('images').addEventListener('click' ,function(e) {
//     console.log(`clicked inside the ul`);
    
// })
// document.getElementById('owl').addEventListener('click' ,function(e) {
//     console.log(` owl clicked`);
//     e.stopPropagation();
// })

// now it  stopped the propagation 




// document.getElementById('images').addEventListener('click' ,function(e) {
//     console.log(`clicked inside the ul`);
    
// })

// document.getElementById('google').addEventListener('click',function(e){
//     e.preventDefault();
//     e.stopPropagation();
//     console.log(`google clicked `);
// })





// Challenge :  if we clicked on any li or image that li will removed 



// document.querySelector('#images').addEventListener('click',function(e){
//     console.log(e.target.parentNode)
//     let removeIt = e.target.parentNode ;
//     removeIt.remove();
//     // Or 
//     // removeIt.parentNode.removeChild(removeIt);
    
// },false)



// *********NOTE**********
// there is an issue in which if we clicked on list / li not on image  
// it will remove all the list items 
// so for overcome this problem we have to add checks


// document.querySelector('#images').addEventListener('click',function(e){
//     console.log(e.target.tagName)
//     if(e.target.tagName === 'IMG'){
//         console.log(e.target.id);
//         e.preventDefault()
//         let removeIt = e.target.parentNode ;
//         removeIt.remove(); 
//           // Or 
//     // removeIt.parentNode.removeChild(removeIt);
//     }
  
    
// },false)





// ************NOTE***************** 
// Events to be covered are :  types , timestamp , preventDefault  , target , toElement 
//                        srcElement , currentTarget , clientX , clientY , screenX , screenY
//                      altKey, ctrlKey,shiftKey, keyCode 





// document.getElementById('button').addEventListener('click',function (e) {
//     console.log(e.clientX)
//     console.log(e.clientY)

// })





// document.addEventListener('keydown',function(e){
//     if(e.ctrlKey && e.key ==="s"){
//         e.preventDefault()
//         console.log("Custom log");
        
//     }
// })



// document.getElementById('canvas').addEventListener('click',function(e){
//     console.log(e.screenX);
//     console.log(e.screenY);
    
// })


// document.addEventListener('keypress',function(e){
//     if(e.shiftKey || e.key === "enter"){
//         console.log(`line break,Using SHIFT+Enter`);
        
//     }
// })



// document.getElementById('table').addEventListener('click',function(e){
//     console.log(e.target.tagName);
//     if(e.target.tagName === "TD"){
//         console.log(e.target);
        
//     }
    
// })

// // OR 

// document.getElementById('table').addEventListener('click', function(e) {
//     if (e.target.tagName === "TD") {
//         let cell = e.target;
//         let rowIndex = cell.parentElement.rowIndex;  // it will show the row index
//         let cellIndex = cell.cellIndex;              // it will show the column index
//         console.log(`Row: ${rowIndex}, Column: ${cellIndex}, Value: ${cell.innerText}`);
//     }
// });



// // Toggle visibility 
// document.getElementById('btn').addEventListener('click', function (e) {
//     let div = document.getElementById('myDiv')
//     if(div.style.display === "none"){
//         div.style.display = "block"
//     }
//     else {
//         div.style.display = "none"
//     }
// })





// // Back Ground Color using dropdown


// // Store the original page colors before user changes anything
// let originalBg = document.body.style.backgroundColor;
// let originalColor = document.body.style.color;
// document.querySelector('#Color').addEventListener('change',function(){
//     let selectedValue = this.value 
//     if(selectedValue === "red"){
//        document.body.style.backgroundColor =selectedValue 
//        document.body.style.color = "Yellow" 
//     } else if(selectedValue === "blue"){
//         document.body.style.backgroundColor =selectedValue 
//         document.body.style.color = "white" 
//     } else if(selectedValue === 'green'){
//         document.body.style.backgroundColor =selectedValue 
//         document.body.style.color = "Orange" 
//     }
//     else {
//         document.body.style.backgroundColor = originalBg;
//         document.body.style.color = originalColor;
//     }
// })







// // Dynamic List Rendering


// let unOrderedList = document.getElementById('arrList')

// let Array = ["Sami","Aaqib","Fawad","Saad","Hamael"]


// function renderList (){

// unOrderedList.innerHTML = "";

// Array.forEach ( function(item){
//     let li = document.createElement('li')
//     li.textContent = item
//     unOrderedList.appendChild(li)
// });
// }

// renderList();

// document.getElementById('myForm').addEventListener('submit',function(e){
//     e.preventDefault()
//     let input= document.getElementById('name')
//     let inputValue = input.value.trim()
//   if (inputValue) {          // only add if not empty
//     Array.push(inputValue);
//     input.value = "";        // clear input
//     renderList();            // re-render
//   }
// })









