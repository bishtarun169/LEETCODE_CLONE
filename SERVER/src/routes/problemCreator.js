const express = require("express") ; 
const adminMiddleWare = require("../middleware/adminMiddleware") ; 
const userMiddleWare = require("../middleware/userMiddleware") ; 
const {createProblem , updateProblem, deleteProblem , getProblemById , getAllProblem , solvedAllProblemsByUser , getAllProblemSubmission } = require("../controllers/userProblem") ; 

//problem router for all api related to problem 
const problemRouter = express.Router() ; 
//these apis requires admin power(thereby admin middleware is req over here)
problemRouter.post('/create' , adminMiddleWare,  createProblem) ; 
problemRouter.put("/:id" , adminMiddleWare ,  updateProblem) ; 
problemRouter.delete("/:id" ,adminMiddleWare ,deleteProblem) ;

//these apis can be hit by any normal user( that is authenticated thereby user middleware check its authentication each time it request )
problemRouter.get('/getProblemById/:id', userMiddleWare , getProblemById) ; 
problemRouter.get('/getAllProblem' , userMiddleWare,  getAllProblem) ;
problemRouter.get("/getUsersolvedProblems/:userId" , userMiddleWare, solvedAllProblemsByUser) ; 
problemRouter.get("/getAllProblemSubmission/:_problemId" , userMiddleWare , getAllProblemSubmission)

module.exports = problemRouter ; 