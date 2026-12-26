const jwt = require("jsonwebtoken") ; 
const User = require("../models/usermodel") ; 
const {redisClient} = require("../config/redis") ; 

require("dotenv").config() ; 


//this middle ware verifies whether the request came from a admin or not 
//first check whether the token is of admin or not 
const adminMiddleWare = async (req , res ,next)=>{
     try
        {
            const {token} = req.cookies ; 
            //check token exists 
            if(!token)
            {
                throw new Error("Token Absent") ; 
            }
    
            //check if token is valid 
            const payload = jwt.verify(token , process.env.JWT_SECRET_KEY) ; 

            
            //check payload contains _id field for checking user existence in db also checking if it is 
            const {_id , role} = payload ; 

            if(!role || role != 'admin')
            {
                throw new Error("Invalid token")
            }

            if(!_id)
            {
                throw new Error("Invalid token") ; 
            }
    
            
            //check if the id(user) is present in the db or not 
            const result = await User.findById(_id) ; 
            if(!result)
            {
                throw new Error("User doesnt Exist") ; 
            }
    
            //check if this token has been blocked ( present in redis block list )
            const isBlocked = await redisClient.exists(`token:${token}`) ; 
            if(isBlocked)
            {
                throw new Error("Invalid Token") ; 
            }
    
            //store the user details in the request as no further db call is required to get user details
            req.result = result ; 
            
            next() ; 
        }
        catch(err)
        {
            console.log("middleWare.adminMiddleware.adminMiddleWare error") ; 
            res.status(401).json({
                error : `Error : ${err}`
            }) ; 
        }

}

module.exports = adminMiddleWare  ; 