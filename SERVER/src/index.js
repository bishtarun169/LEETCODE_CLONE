const express = require("express") ; 
const dotenv = require("dotenv") ; 
dotenv.config() ;
const connectMongoDb = require("./config/db.js") ; 
const cookieparser = require("cookie-parser") ; 



const app = express() ; 
app.use(express.json()) ; 
app.use(cookieparser()) ; 




async function initialiseConnections() {
    
    
    try
    {
        await Promise.all([connectMongoDb()]) ;

        console.log("MONGO DB CONNECTED") ; 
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
