const { createClient } = require('redis') ; 
require("dotenv").config() ; 

const redisClient = createClient({
    username: 'default',
    password: process.env.REDIS_PASSWORD,
    socket: {
        host: process.env.REDIS_HOST_ID ,
        port: process.env.REDIS_PORT_NO
    }
});


async function connectRedis()
{
    await redisClient.connect() ; 
}

module.exports = {connectRedis ,redisClient} ; 

