const {connectRedis ,redisClient} = require("../config/redis") ; 

const coolDownMiddleWare = async (req , res , next)=>{

    try
    {
        const userId = req.result._id ; 
        const rediskey = `submit_Cooldown:${userId}` ; 

        const exists = await redisClient.exists(rediskey) ; 
        
        //if exist then say too many request
        if(exists){

            return res.status(429) .json({
                error : "Please wait 10 sec before submitting again"
            }); 
        }

        // Set cooldown period
        await redisClient.set(rediskey, 'cooldown_active', {
            EX: 10, // Expire after 10 seconds
            NX: true // Only set if not exists
        });

        next();
    }
    catch(err)
    {
        console.log("middleWare.coolDownRateLimiter.coolDownMiddleWare error") ;
        res.status(500).json({
            error : `Internal server error:${err}`
        })
    }
    

} ; 


module.exports = coolDownMiddleWare ; 