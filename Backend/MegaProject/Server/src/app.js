import express from 'express'
import cors from 'cors'
import cookieParser from 'cookie-parser';



const app = express()


// configurations : 


// we use cors  for setting that which origin we will accept the req  from client side 
// it is also used for security that no one is able to get access to  our server expect the configured one's 
app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true

}))
// for accept jason here but set the limit  of accepting json at a time 
app.use(express.json({ limit: '16kb' }))


// here we use urlencoded for receiving data from url 
app.use(express.urlencoded({
    extended: true,
    limit: '16kb'
})) // use  extended for accepting nested object 



// use static for storing the files or pdf or images in our server  and 
// that is available  for everyone  
// and set  folder reference of public/temp  
app.use(express.static('public'))

app.use(cookieParser())




// Routes  imports
import userRouter from './routes/user.routes.js'
import videoRouter from './routes/video.routes.js'
import subscriptionRouter from './routes/subscription.routes.js'
import tweetRouter from './routes/tweet.routes.js'
import LikeRouter from './routes/like.routes.js'
import playListRouter from './routes/playlist.routes.js'
import healthCheckRouter from './routes/healthCheck.routes.js'
import dashboardRouter from './routes/dashboard.routes.js'
import commentRouter from './routes/comment.routes.js'




// routes deceleration
app.use('/api/v1/users',userRouter)
app.use('/api/v1/videos',videoRouter)
app.use('/api/v1/subscription',subscriptionRouter)
app.use('/api/v1/tweet',tweetRouter)
app.use('/api/v1/like',LikeRouter)
app.use('/api/v1/playlist',playListRouter)
app.use('/api/v1/healthCheck',healthCheckRouter)
app.use('/api/v1/dashboard',dashboardRouter)
app.use('/api/v1/comment',commentRouter)


export { app };
