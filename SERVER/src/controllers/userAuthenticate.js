const User = require("../models/usermodel.js") ; 
const validateUserDetails = require('../utils/valideUserDetails.js') ; 
const bcrypt = require('bcrypt') ; 
const jwt = require("jsonwebtoken") ; 
require("dotenv").config() ; 

const register = async (req , res) =>{

    try
    {
        //api level validation
        validateUserDetails(req.body) ;  

        //store the password in the hashed form
        req.body.password  = await bcrypt.hash(req.body.password , 10) ; 

        //create the user and store it in the db (email is unique at db schema level so duplicate user gets blocked)
        const userRegisterd = await User.create(req.body) ; 

        //create the jwt token and send it to client 
        const token =  jwt.sign({_id : userRegisterd._id , email_id : req.body.email_id}, process.env.JWT_SECRET_KEY , {expiresIn : 60*60 }) ; 
        res.cookie(`token` , token , {maxAge : 60*60*1000}) ; //remove the jwt from cookie after 1hr from frontend client browser

        //successfull response
        res.status(201).send('User Created successfully') ; 
    }
    catch(err)
    {
        res.status(400).send(`Error : ${err}`) ; 
    }
}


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
        const token =  jwt.sign({_id : user._id , email_id : req.body.email_id}, process.env.JWT_SECRET_KEY , {expiresIn : 60*60 }) ; 
        res.cookie(`token` , token , {maxAge : 60*60*1000}) ; //remove the jwt from cookie after 1hr from frontend client browser

        res.status(200).send("login successfull") ;  
    }
    catch(err)
    {
        res.status(401).send(`Error: ${err}`) ; 
    }
}


const logout  = async(req, res)=>{
    try{

    }
    catch(err)
    {
        
    }
}


module.exports = {register , login} ; 
