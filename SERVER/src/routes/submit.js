const express = require("express") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 
const {submitCode} = require("../controllers/userSubmission") ; 


const submitRouter = express.Router() ; 

submitRouter.post("/submit/:_problemID" , userMiddleWare , submitCode ) ; 
