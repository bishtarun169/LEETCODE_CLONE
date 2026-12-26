const express = require("express") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 
const {submitCode , runCode} = require("../controllers/userSubmission") ; 
const coolDownMiddleWare = require("../middleware/coolDownRateLimiter")

const submitRouter = express.Router() ; 

submitRouter.post("/submitCode/:_problemID" , userMiddleWare , coolDownMiddleWare ,  submitCode ) ;
submitRouter.post("/runCode/:_problemID" , userMiddleWare ,coolDownMiddleWare ,  runCode)  ; 


module.exports = submitRouter ; 