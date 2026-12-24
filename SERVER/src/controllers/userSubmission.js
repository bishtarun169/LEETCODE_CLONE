const Problem = require("../models/problemModel") ; 
const Submission = require("../models/submission") ; 
const {getLanguageById , submitBatch , submitToken , getStatusDescription}  = require("../utils/problemUtility");



const submitCode = async(req , res)=>{
    
    try
    {
        const {_problemID} = req.params ; 
        const user_id = req.result._id ; 
        const {user_Code , language} = req.body ; 

        if(!_problemID)
            return res.status.send("Problem Id missing") ; 
        if(!user_id)
            return res.status.send("User Id missing") ; 
        if(!user_Code)
            return res.status.send("User Code missing") ; 
        if(!language)
            return res.status.send("Language missing") ;
        
        //fetch all the test cases corresponding to the problem
        const problem = await Problem.findById(_problemID) ; //this is the problem fetched from db that the user is submitting right now  

        //store the submission of the user in the db with submission status as pending untill online compiler .io  process the user code 
        const submissionResult = await Submission.create({
            userId:user_id ,
            problemId:_problemID ,
            code:user_Code ,
            language:language , 
            testCasesPassed : 0 ,
            status : "pending" ,
            testCasesTotal : problem.hiddenTestCases.length 
        }) ; 


        //now pass the submitted code to online compiler.io to test code 

        //creating the submission array so that batched submission can be done to online compiler .io
        const submissions = problem.hiddenTestCases.map((testCase)=>({
            language_id : getLanguageById(language) , 
            source_code : user_Code ,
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
                runtime += parseFloat(test.time) ; 
                memory = max(memory , tes.memory) ; 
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
        submissionResult.runtime = runtime ; 
        submissionResult.memory = memory ; 
        submissionResult.errorMessage = errorMessage ; 
        submissionResult.testCasesPassed = testCasesPass ; 

        await submissionResult.save() ; //save the updated entries in the db 

        res.status(201).send(submissionResult) ; 

    }
    catch(err)
    {
        res.status(500).send("Internal server Error") ; 
    }
}


module.exports = {submitCode} ; 


// [
//   {
//     source_code: '#include <iostream>\n' +
//       'using namespace std;\n' +
//       '\n' +
//       'class Solution {\n' +
//       'public:\n' +
//       '    int sum(int a, int b) {\n' +
//       '        return a + b;\n' +
//       '    }\n' +
//       '};\n' +
//       '\n' +
//       'int main() {\n' +
//       '    int a, b;\n' +
//       '    cin >> a >> b;\n' +
//       '    Solution obj;\n' +
//       '    cout << obj.sum(a, b) << endl;\n' +
//       '    return 0;\n' +
//       '}',
//     language_id: 105,
//     stdin: '2 3',
//     expected_output: '5',
//     stdout: '5\n',
//     status_id: 3,
//     created_at: '2026-12-24T15:52:10.453Z',
//     finished_at: '2026-12-24T15:52:11.424Z',
//     time: '0.0233',
//     memory: 6568,
//     stderr: null,
//     token: 'a8da90b2-209f-4337-8373-96d8c6a3e07f',
//     number_of_runs: 1,
//     cpu_time_limit: '30.0',
//     cpu_extra_time: null,
//     wall_time_limit: '30.0',
//     memory_limit: 524288,
//     stack_limit: null,
//     max_processes_and_or_threads: 16,
//     enable_per_process_and_thread_time_limit: false,
//     enable_per_process_and_thread_memory_limit: false,
//     max_file_size: null,
//     compile_output: null,
//     exit_code: 0,
//     exit_signal: null,
//     message: null,
//     wall_time: '0.5675',
//     compiler_options: null,
//     command_line_arguments: null,
//     redirect_stderr_to_stdout: false,
//     callback_url: null,
//     additional_files: null,
//     enable_network: false,
//     status: { id: 3, description: 'Accepted' },
//     language: { id: 105, name: 'C++ (GCC 15)' }
//   }
// ]
