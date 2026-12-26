const Problem = require("../models/problemModel") ; 
const Submission = require("../models/submission") ; 
const {getLanguageById , submitBatch , submitToken , getStatusDescription}  = require("../utils/problemUtility");



const submitCode = async(req , res)=>{
    
    try
    {   
       
        const {_problemID} = req.params ; 
        const user_id = req.result._id ; 
        const {code , language} = req.body ; 


        if(!_problemID)
            return res.status(400).send("Problem Id missing") ; 
        if(!user_id)
            return res.status(400).send("User Id missing") ; 
        if(!code)
            return res.status(400).send("User Code missing") ; 
        if(!language)
            return res.status(400).send("Language missing") ;
        
        //fetch all the test cases corresponding to the problem
        const problem = await Problem.findById(_problemID) ; //this is the problem fetched from db that the user is submitting right now  
        if(!problem)
        {
            return res.status(400).send("Problem not present")  ; 
        }
        
        //store the submission of the user in the db with submission status as pending untill online compiler .io  process the user code 
        const submissionResult = await Submission.create({
            userId:user_id ,
            problemId:problem._id ,
            code:code ,
            language:language , 
            status : "pending" ,
            testCasesPassed : 0 ,
            testCasesTotal : problem.hiddenTestCases.length 
        }) ; 

        //now pass the submitted code to online compiler.io to test code 
        const languageId = getLanguageById(language) ; 

        //creating the submission array so that batched submission can be done to online compiler .io
        const submissions = problem.hiddenTestCases.map((testCase)=>({
            language_id : languageId,
            source_code : code ,
            stdin : testCase.input , 
            expected_output : testCase.output 
        })) ; 


        const submitResult = await submitBatch(submissions) ; //this returns an array of token for each test cases 
        const resultTokens = submitResult.map((value)=> value.token) ; //this returns an array of tokens sent by onlinecompiler.io
        //this contains status of each test case submission 
        const testResult = await submitToken(resultTokens) ; 
        
        //update the submission in the database from pending to succes or any error 
        let runtime = 0 ; 
        let memory = 0 ; 
        let testCasesPass = 0 ; 
        let status = getStatusDescription(3) ;  //this description is 'ACCEPTED' initially
        let errorMessage = null ; 

        for(const test of  testResult)
        {
            if(test.status_id == 3)
            {
                runtime += parseFloat(test.time); 
                memory = Math.max(memory , test.memory) ; 
                testCasesPass++ ; 
            }
            else
            {
                status= getStatusDescription(test.status_id) ; 
                errorMessage = test.stderr ; 
            }
        }

        //update the entry for the submission in the db 
        submissionResult.status = status ; 
        submissionResult.runtime = runtime*1000 ; //as i want to store it in milli seconds
        submissionResult.memory = (memory /1024); //as i want to store it in mb
        submissionResult.errorMessage = errorMessage ; 
        submissionResult.testCasesPassed = testCasesPass ; 

        await submissionResult.save() ; //save the updated entries in the db 
       

        console.log(req.result) ; 
        if(status == getStatusDescription(3)) //if problem is solved (all test cases passed)
        {
            if(!req.result.problemsSolved.includes(_problemID) ) //and user has not solved this problem earlier update problem coun tof the user
            {
                req.result.problemsSolved.push(_problemID) ; 
                await req.result.save() ; 
            }
        }

        res.status(201).send(submissionResult) ; 

    }
    catch(err)
    {   
        console.log("Controllers.userSubmission.submitCode error") ; 
        res.status(500).json({
            error : `Internal server Error${err}`
        }) ; 
    }
} ; 

const runCode = async(req ,res)=>{
    try
    {   
       
        const {_problemID} = req.params ; 
        const user_id = req.result._id ; 
        const {code , language} = req.body ; 


        if(!_problemID)
            return res.status(400).send("Problem Id missing") ; 
        if(!user_id)
            return res.status(400).send("User Id missing") ; 
        if(!code)
            return res.status(400).send("User Code missing") ; 
        if(!language)
            return res.status(400).send("Language missing") ;

        //fetch all the test cases corresponding to the problem
        const problem = await Problem.findById(_problemID) ; //this is the problem fetched from db that the user is submitting right now  
        if(!problem)
        {
            return res.status(400).send("Problem not present")  ; 
        }
    
    
        //now pass the submitted code to online compiler.io to test code 
        const languageId = getLanguageById(language) ; 

        //creating the submission array so that batched submission can be done to online compiler .io
        const submissions = problem.visibleTestCases.map((testCase)=>({
            language_id : languageId,
            source_code : code ,
            stdin : testCase.input , 
            expected_output : testCase.output 
        })) ; 


        const submitResult = await submitBatch(submissions) ; //this returns an array of token for each test cases 
        const resultTokens = submitResult.map((value)=> value.token) ; //this returns an array of tokens sent by onlinecompiler.io
        //this contains status of each test case submission 
        const testResult = await submitToken(resultTokens) ; 
        

        res.status(201).send(testResult) ; 

    }
    catch(err)
    {   
        console.log("Controllers.userSubmission.runCode error") ; 
        res.status(500).json({
            error : `Internal server Error${err}`
        }) ; 
    }
} ; 


module.exports = {submitCode , runCode} ; 


