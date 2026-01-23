// const express = require('express')
import express from 'express'
const app = express();
import cors from 'cors'



 


app.use( cors());


// app.get('/',(req,res)=>{
//     res.send('server is ready')
// })

// get a list of 5 jokes 



app.get('/api/jokes',(req,res)=>{
    const jokes = [
         {
    id: 1,
    title: "Introduction to React",
    content: "React is a JavaScript library for building user interfaces."
  },
  {
    id: 2,
    title: "Node.js Basics",
    content: "Node.js allows JavaScript to run on the server side."
  },
  {
    id: 3,
    title: "Understanding Express",
    content: "Express is a minimal and flexible Node.js web application framework."
  },
  {
    id: 4,
    title: "Firebase Authentication",
    content: "Firebase provides secure authentication services for web and mobile apps."
  },
  {
    id: 5,
    title: "MongoDB Overview",
    content: "MongoDB is a NoSQL database used for storing JSON-like documents."
  }
    ]

    res.send(jokes)
})




const port = process.env.PORT || 3000 ;
 
app.listen(port,()=>{
    console.log(`Server is running on Port : ${port}`);
})

