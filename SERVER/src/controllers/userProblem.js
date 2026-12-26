const Problem = require("../models/problemModel") ; 
const User = require("../models/usermodel") ; 
const Submission = require("../models/submission") ; 
//utility functions 
const {getLanguageById , submitBatch , submitToken , getStatusDescription} = require("../utils/problemUtility") ; 


const createProblem = async (req , res)=>{
    
    const {title , description , difficulty , tags , visibleTestCases , hiddenTestCases , startCode , referenceSolution , problemCreator} = req.body ; 

    try{
        //for each language create a submission array so that batched submission can be sent 
        for(const {language , completeCode } of referenceSolution)
        {
                
            const languageid = getLanguageById(language) ; 
            const sourceCode = completeCode ; 
            //creating the submission array so that batched submission can be done to judge0
            const submissions = visibleTestCases.map((testCase)=>({
                language_id : languageid , 
                source_code : sourceCode ,
                stdin : testCase.input , 
                expected_output : testCase.output 
            })) ; 

            const submitResult = await submitBatch(submissions) ; //this returns an array of token for each test cases 
        
            const resultTokens = submitResult.map((value)=> value.token) ; //this returns an array of tokens sent by onlinecompiler.io
            //this contains status of each test case submission 
            const testResult = await submitToken(resultTokens) ; 
        
            for(const test of testResult)
            {
                if(test.status_id !=3) //if any test case contains status_id !=3 means for that test case some error has occured
                {   

                    const statusDescription = getStatusDescription(status_id.to_String()) ; 
                    return res.status(400).send(statusDescription) ; 
                }
            }
        }

        //now for each language each test cases has been passed now we can store the admin problem and its related details in the db 
        await Problem.create({
            ...req.body ,
            problemCreator : req.result._id //store the object id of the admin details 
        }) ; 
        res.status(201).send("Problem Created and Saved Successfully") ;
    }
    catch(err)
    {
        console.log("Controllers.userProblem.createProblem error") ; 
        res.status(400).json({
            error : `Error : ${err}`
        }) ; 
    }
} ; 


const updateProblem = async( req , res)=>{
    
    const {id} = req.params ; 

    try
    {
        if(!id)
            return res.status(400).send("Missing Id") ; 

        const DSA_PROBLEM = await Problem.findById(id) ; 

        if(!DSA_PROBLEM)
            return res.status(404).send(`Problem with : ${id} doesnt Exist`) ; 

        
        const {title , description , difficulty , tags , visibleTestCases , hiddenTestCases , startCode , referenceSolution , problemCreator} = req.body ; 

        
            //for each language create a submission array so that batched submission can be sent 
            for(const {language , completeCode } of referenceSolution)
            {
                    
                const languageid = getLanguageById(language) ; 
                const sourceCode = completeCode ; 
                //creating the submission array so that batched submission can be done to judge0
                const submissions = visibleTestCases.map((testCase)=>({
                    language_id : languageid , 
                    source_code : sourceCode ,
                    stdin : testCase.input , 
                    expected_output : testCase.output 
                })) ; 

                const submitResult = await submitBatch(submissions) ; //this returns an array of token for each test cases 
            
                const resultTokens = submitResult.map((value)=> value.token) ; //this returns an array of tokens sent by onlinecompiler.io
                //this contains status of each test case submission 
                const testResult = await submitToken(resultTokens) ; 
                console.log(testResult) ; 
                for(const test of testResult)
                {
                    if(test.status_id !=3) //if any test case contains status_id !=3 means for that test case some error has occured
                    {   

                        const statusDescription = getStatusDescription(status_id.to_String()) ; 
                        return res.status(400).send(statusDescription) ; 
                    }
                }
            }

            //now for each language each test cases has been passed now we can update the problem details in the db followed by running validators and return the updated document
            const newProblem = await Problem.findByIdAndUpdate(id , {...req.body} , {runValidators : true , new : true}) ; 
            res.status(201).send("Updated Problem successfully") ;
        }
        catch(err)
        {
            console.log("Controllers.userProblem.updateProblem error") ; 
            res.status(500).json({
                error : `Error : ${err}`
            }) ; 
        }

}

const deleteProblem = async (req , res)=>{
    const {id} = req.params ; 

    try
    {

        if(!id)
            return res.status(400).send("Missing Id") ; 

        const deletedProblem = await Problem.findByIdAndDelete(id) ; 

        if(!deletedProblem)
                return res.status(404).send("Problem Missing") ; 

        res.status(201).send("Problem Deleted Successfully"); 
    }
    catch(err)
    {
        console.log("Controllers.userProblem.deleteProblem error") ; 
        res.status(500).json({
            error : `Error : ${err}`
        }) ; 
    }
}


const getProblemById = async(req ,res)=>{
    
    
    const {id} = req.params ; 
    try
    {

        if(!id)
            return res.status(400).send("Missing Id") ; 

        const dsaProblem = await Problem.findById(id).select('title description difficulty tags visibleTestCases startCode referenceSolution') ; 

        if(!dsaProblem)
                return res.status(404).send("Problem Missing") ; 

        res.status(201).send(dsaProblem); 
    }
    catch(err)
    {
        console.log("Controllers.userProblem.getProblemById error") ; 
        res.status(500).json({
            error : `Error : ${err}`
        }) ; 
    }
}

const getAllProblem = async (req , res)=>{
    
    try
    {
        const dsaProblem = await Problem.find({}).select(`title _id tags difficulty`) ; 

        if(!dsaProblem)
                return res.status(404).send("Problem Missing") ; 

        res.status(201).send(dsaProblem); 
    }
    catch(err)
    {
        console.log("Controllers.userProblem.getAllProblem error") ; 
        res.status(500).json({
            error : `Error : ${err}`
        }) ; 
    }
}

const solvedAllProblemsByUser = async(req, res)=>{
    try{
        //find out the specific details of problems solve dby the user ( by populatiing the references of the solved problems)
        const userId = req.result._id ; 
        const user = await User.findById(userId).populate({
            path : "problemsSolved",
            select : "_id title difficulty tags"
        }) ; 
        res.status(200).send(user.problemsSolved) ;
    }
    catch(err)
    {
        console.log("Controllers.userProblem.solvedAllProblemsByUser error") ; 
        res.status(500).json({
            error : `Error : ${err}`
        }) ; 
    }
}   

const getAllProblemSubmission = async(req ,res)=>{
    try{
        const {_problemId} = req.params ; 
        const userId = req.result._id ; 


        const ans = await Submission.find({userId:userId , problemId:_problemId}) ; 
        if(ans.length == 0)
            return res.status(200).send("No Submission") ; 
        res.status(200).send(ans) ; 

    }
    catch(err)
    {
        console.log("Controllers.userProblem.getAllProblemSubmission error") ; 
        res.status(500).json({
            error : `Error : ${err}`
        }) ; 
    }
};

module.exports = {createProblem , updateProblem , deleteProblem , getProblemById , getAllProblem,  solvedAllProblemsByUser , getAllProblemSubmission} ; 





