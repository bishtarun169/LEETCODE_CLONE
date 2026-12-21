const express = require("express") ; 
const problemRouter = express.Router() ; 
const adminMiddleWare = require("../middleware/adminMiddleware") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 

//these apis requires admin power(thereby admin middleware is req over here)
problemRouter.post('/create' , adminMiddleWare,  problemCreate) ; 
problemRouter.patch("/:id" , adminMiddleWare ,  problemUpdate) ; 
problemRouter.delete("/:id" ,adminMiddleWare ,problemDelete) ;

//these apis can be hit by any normal user( that is authenticated thereby user middleware check its authentication each time it request )
problemRouter.get('/:id', userMiddleWare , getProblem) ; 
problemRouter.get('/' , userMiddleWare,  getAllProblem) ;
problemRouter.get("/:userId" , userMiddleWare, getsolvedProblems) ; 


module.exports = problemRouter ; 