const {getLanguageById , submitBatch} = require("../utils/problemUtility") ; 


const createProblem = async (req , res)=>{
    
    
    const {title , description , difficulty , tags , visibleTestCases , hiddenTestCases , startCode , referenceSolution , problemCreator} = req.body ; 

    //for each language create a submission array so that batched submission can be sent 
    for(const {language , completeCode } of referenceSolution)
    {
        const languageid = getLanguageById(language) ; 
        const sourceCode = completeCode ; 

        //creating the submission array so that batched submission can be done to judge0
        const submissions = visibleTestCases.map((input , output)=>({
            language_id : language_id , 
            source_code : sourceCode ,
            stdin : input , 
            expected_output : output 
        })) ; 

        const submitResult = await submitBatch(submissions) ; 

        
    }
} ; 






module.exports = {createProblem} ; 



//


