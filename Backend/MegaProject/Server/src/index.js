import dotenv from 'dotenv'
dotenv.config({
    path : '/Users/samiafzal/Desktop/Dev Journey/Chai or Code /Backend/MegaProject/Server/.env'
})

import connectDB from "./db/index.js";
import { app } from "./app.js";


const port = process.env.PORT || 8000 ;

connectDB()
.then( ()=>{
    app.listen(port,()=>{
        console.log(`Server is running on port : ${port}`);
    })
    app.on('error',(error)=>{
        console.log(`ERROR : ${error}`);
        throw error
    })
})
.catch( (err)=> {
    console.log("MONGODB Connection failed !!! ",err);

} )



 
















/*
import express from "express"
const app = express()
( async () => {
    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/${DB_NAME}`)
        app.on("error", (error) => {
            console.log("ERROR: ", error);
            throw error
        })

        app.listen(process.env.PORT, () => {
            console.log(`App is listening on port ${process.env.PORT}`);
        })

    } catch (error) {
        console.error("ERROR: ", error)
        throw err
    }
})()
    
*/