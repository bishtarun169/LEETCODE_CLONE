const express = require("express") ; 
const {login , register , logout , adminRegister , deleteProfile , checkUser} = require("../controllers/userAuthenticate") ; 
const authRouter = express.Router() ; 

const adminMiddleWare = require("../middleware/adminMiddleware") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 

authRouter.post('/register' , register) ; 
authRouter.post('/login' , login) ; 
authRouter.post('/logout' , userMiddleWare ,  logout) ;
authRouter.post("/admin/register" , adminMiddleWare , adminRegister) ; 
authRouter.delete("/deleteProfile" , userMiddleWare , deleteProfile) ; 


//this api is hit by the frontend every time a new user comes to the platform so that we can authenticate user or if it is authentiated directly log him/her in 
authRouter.get('/checkUser' , userMiddleWare , checkUser) ; 
//authRouter.get('/getProfile' , getProfile) ; 

module.exports = authRouter ; 
