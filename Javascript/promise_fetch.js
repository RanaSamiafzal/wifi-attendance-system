// PROMISE ; 
//          promise is an object represent the  eventual completion or failure of and asynchronous  operations 
//          and its resulting value 

// it has three state :
// 1. Pending
// 2. fulfilled
// 3. rejected 



const promiseOne = new Promise(function(resolve,reject){
    // Do an async task 
    // DB call ,cryptography, network

    setTimeout(function(){
        console.log('Async task is completed');
        resolve() // resolve is directly connected to the .then() 
    },1000)
})
promiseOne.then(()=>{
    console.log('promise consumed');
})


new Promise((resolve,reject) => {
     setTimeout(() => {
        console.log("Async 2 completed");
        resolve()
     }, 1000);   
}).then(()=>{
    console.log('Async 2 resolved');
    
})



// as we know that  resolve is directly connected to the .then()
//  we don't only used setATimeout every time 
// some time we have data from network and we have to pass  that data 

const promiseThree  = new Promise((resolve,reject)=>{
  setTimeout(() => {
    resolve({username : 'Sami' , email : 'sami@example.com'})
  }, 1000);  
})

promiseThree.then((user)=>{
    console.log(user);
}) 


const promiseFour = new Promise((resolve,reject)=>{
    setTimeout(() => {
        let error = false
        if(!error){
            resolve({username : "Sami", Password : "123"})
        }else {
            reject('OOPS, Something went wrong')
        }
    }, 1000);
})
promiseFour.then((user)=>{
    return user.username
})
.then((username)=>{
    console.log(username);
})
.catch((error)=>{
    console.log(error);
    
})
.finally(()=>{
    console.log("The promise is either resolved or rejected");
    
})


const promiseFive = new Promise((resolve,reject)=>{
        setTimeout(() => {
        let error = true
        if(!error){
            resolve({username : "Javascript", Password : "123"})
        }else {
            reject('OOPS, JS went wrong')
        }
    }, 1000);
})

async function ConsumedPromiseFive() {
   try {
    const response = await promiseFive  
   console.log(response);
   } catch (error) {
    console.log(error);
   }
   
}
ConsumedPromiseFive()




async function getUser() {
   try {
    const response = await fetch('https://api.github.com/users/RanaSamiafzal')
    const data = await response.json() // response take time so we  need to await this
    console.log(data);
   } catch (error) {
    console.log(error);
   }   
}
getUser()





fetch('https://api.github.com/users/RanaSamiafzal')
.then((response)=>{
    return response.json()
})
.then((data)=>{
    console.log(data);
})
.catch((error)=>{
    console.log(error);  
})


//NOTE !


// QUESTION :  there is an interview question That  you  used promise for network request and you received an ERROR CODE-404
// So, where you find that error code whether in resolve or reject 

// ANSWER :  you found that in resolve because it is not an error , 
//           it has been error when browser  failed to do requests





