const express = require("express") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 
const {submitCode , runCode} = require("../controllers/userSubmission") ; 


const submitRouter = express.Router() ; 

submitRouter.post("/submitCode/:_problemID" , userMiddleWare , submitCode ) ;
submitRouter.post("/runCode/:_problemID" , userMiddleWare , runCode)  ; 


module.exports = submitRouter ; 