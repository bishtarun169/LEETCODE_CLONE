const mongoose = require("mongoose") ; 
const dotenv = require("dotenv") ;

dotenv.config() ; 

async function connectMongoDb()
{   
    await mongoose.connect(process.env.MONGO_DB_CONNECTION_STRING) ; 
}


module.exports = connectMongoDb ; 