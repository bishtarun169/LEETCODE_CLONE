const express = require("express") ; 
const {login , register , logout , adminRegister} = require("../controllers/userAuthenticate") ; 
const authRouter = express.Router() ; 

const adminMiddleWare = require("../middleware/adminMiddleware") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 

authRouter.post('/register' , register) ; 
authRouter.post('/login' , login) ; 
authRouter.post('/logout' , userMiddleWare ,  logout) ;
authRouter.post("/admin/register" , adminMiddleWare , adminRegister) ; 
//authRouter.get('/getProfile' , getProfile) ; 

module.exports = authRouter ; 
