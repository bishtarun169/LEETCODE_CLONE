const express = require("express") ; 
const dotenv = require("dotenv") ; 
dotenv.config() ;
//db connections 
const connectMongoDb = require("./config/db.js") ; 
const {connectRedis} = require("./config/redis.js") ; 

const cookieparser = require("cookie-parser") ; 
const cors = require("cors") ; 

//routers 
const authRouter = require("./routes/userAuthentication.js");
const problemRouter = require("./routes/problemCreator.js") ; 
const submitRouter = require("./routes/submit.js"); 

const app = express() ; 

app.use(cors({
    origin : process.env.FRONTEND_ORIGIN_URL,
    credentials : true,
}))

app.use(express.json()) ; 
app.use(cookieparser()) ; 


//route all user authentication api request to this router
app.use(`/user` , authRouter) ; 
app.use('/problem' , problemRouter) ; 
app.use('/submission' , submitRouter) ; 


async function initialiseConnections() {
    
    try
    {
        await Promise.all([connectMongoDb() , connectRedis()]) ;

        console.log("MONGO DB CONNECTED") ; 
        console.log("REDIS CONNECTED") ; 

        app.listen(process.env.SERVER_PORT_NO , ()=>{
            console.log(`SERVER LISTENING ON PORT: ${process.env.SERVER_PORT_NO}`) ; 
        })
    } 
    catch(err)
    {
        console.log("Connection Failed\n"+err) ; 
    }    
}

initialiseConnections() ; 
