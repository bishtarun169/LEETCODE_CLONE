const {redisClient} = require("../config/redis.js") ; 
const validateUserDetails = require('../utils/valideUserDetails.js') ; 
const bcrypt = require('bcrypt') ; 
const jwt = require("jsonwebtoken") ; 

const User = require("../models/usermodel.js") ; 
const Submission = require("../models/submission.js") ; 
require("dotenv").config() ; 

//user registration
const register = async (req , res) =>{

    try
    {
        //api level validation
        validateUserDetails(req.body) ;  

        //make the person whose request came through this route as a user (even if the body contains role as user since this path is for only user only)
        req.body.role =`user` ; 

        //store the password in the hashed form
        req.body.password  = await bcrypt.hash(req.body.password , 10) ; 

        //create the user and store it in the db (email is unique at db schema level so duplicate user gets blocked)
        const userRegisterd = await User.create(req.body) ; 

        //create the jwt token and send it to client 
        const token =  jwt.sign({_id : userRegisterd._id , role:`user` ,  email_id : req.body.email_id}, process.env.JWT_SECRET_KEY , {expiresIn : 60*60 }) ; 
        res.cookie(`token` , token , {maxAge : 60*60*1000}) ; //remove the jwt from cookie after 1hr from frontend client browser

        //some data that is needed for frontend to display after register
        const reply = {
            emailId : userRegisterd.email_Id ,
            firstName : userRegisterd.first_Name , 
            _id : userRegisterd._id 
        } ; 

        //successfull response
        res.status(200).json({
            user : reply , 
            message : "User Registered Successfully"
        })
        
    }
    catch(err)
    {
        console.log("Controllers.userAuthenticate.register Controller error") ; 
        res.status(400).json({
            error : `Error : ${err}`
        }) ; 
    }
}

//user and admin login
const login = async (req  , res)=>{
    try{

        //if req doest contain information
        const {email_id , password} = req.body ; 
        if(!email_id || !password)
        {
            throw new Error("Invalid Credential") ; 
        }

        //fetch user details from db 
        const user = await User.findOne({email_id}) ; 
        
        //check password is matched or not
        const isAllowed = await bcrypt.compare(password , user.password) ; 

        if(!isAllowed)
        {
            throw new Error("Invalid Credentials") ; 
        }

        //create the jwt token and send it to client 
        const token =  jwt.sign({_id : user._id ,role : user.role ,  email_id : req.body.email_id}, process.env.JWT_SECRET_KEY , {expiresIn : 60*60 }) ; 
        res.cookie(`token` , token , {maxAge : 60*60*1000}) ; //remove the jwt from cookie after 1hr from frontend client browser

        //frontend required data to display to user
        const reply = {
            emailId : user.email_Id ,
            firstName : user.first_Name , 
            _id : user._id 
        } ; 

        //successfull response
        res.status(200).json({
            user : reply , 
            message : "Login successfull"
        })
    }
    catch(err)
    {
        console.log("Controllers.userAuthenticate.login Controller error") ; 
        res.status(401).json({
            error : `Error : ${err}`
        }) ; 
    }
}

//user and admin logout 
const logout  = async(req, res)=>{
    try
    {
        //here token sent by client has been validated by the middleware
        const {token} = req.cookies ; 
        
        //get the payload from the token to get the expiry time
        const payload = jwt.decode(token) ; 

        //add the token in redis block list 
        await redisClient.set(`token:${token}` , `blocked`) ; 
        //expire the token at its intended invalid time 
        await redisClient.expireAt(`token:${token}` , payload.exp) ; 

        //send blank token to the client 
        res.cookie('token' , null , {expires : new Date(Date.now()) } )  ; 
        res.status(200).send("Logout Successfull") ; 
    }
    catch(err)
    {
        console.log("Controllers.userAuthenticate.logout Controller error") ; 
        res.status(503).json({
            error : `Error : ${err}`
        }) ; 
    }
}

//admin can carry out registering a user or a new admin using this 
const adminRegister = async( req , res)=>{

   try
    {   
        
        //api level validation
        validateUserDetails(req.body) ;  

        //store the password in the hashed form
        req.body.password  = await bcrypt.hash(req.body.password , 10) ; 

        //create the user and store it in the db (email is unique at db schema level so duplicate user gets blocked)
        const adminRegistered = await User.create(req.body) ; 

        //create the jwt token and send it to client 
        const token =  jwt.sign({_id : adminRegistered._id , role:user.role ,  email_id : req.body.email_id}, process.env.JWT_SECRET_KEY , {expiresIn : 60*60 }) ; 
        res.cookie(`token` , token , {maxAge : 60*60*1000}) ; //remove the jwt from cookie after 1hr from frontend client browser

        //successfull response
        res.status(201).send('Admin Created successfully') ; 
    }
    catch(err)
    {
        console.log("Controllers.userAuthenticate.adminRegister Controller error") ; 
        res.status(400).json({
            error : `Error : ${err}`
        }) ; 
    }
}

const deleteProfile = async(req , res)=>{
    try{
        const userId = req.result._id ; 

        //delete user document 
        await User.findByIdAndDelete(userId) ; 
        // delete all user submitted documents -> this is done using post function defined in user schema 
        // await Submission.deleteMany({userId}) ;
        res.status(200).send("Deleted user Successfully") ; 
    }
    catch(err)
    {
        console.log("Controllers.userAuthenticate.DeleteProfile Controller error") ; 
        res.status(400).json({
            error : `Error : ${err}`
        }) ; 
    }
}

const checkUser = (req, res)=>{
    
    const reply = {
        emailId : req.result.email_Id ,
        firstName : req.result.first_Name , 
        _id : req.result._id 
    } ; 

    res.status(200).json({
        user : reply , 
        message : "Valid user"
    })
}

module.exports = {register , login , logout , adminRegister , deleteProfile , checkUser} ; 
