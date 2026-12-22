const Problem = require("../models/problemModel") ; 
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

        //now for each language each test cases has been passed now we can store the admin problem and its related details in the db 
        await Problem.create({
            ...req.body ,
            problemCreator : req.result._id //store the object id of the admin details 
        }) ; 
        res.status(201).send("Problem Created and Saved Successfully") ;
    }
    catch(err)
    {
        res.status(400).send("Error Encountered"+err) ; 
    }
} ; 



module.exports = {createProblem} ; 





