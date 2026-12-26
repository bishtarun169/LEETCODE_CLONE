const axios = require("axios"); 
require("dotenv").config() ; 

// Returns the language ID used by the Judge0-compatible API
const getLanguageById = (language) => {
    const lang = {
        "python": 113,
        "c": 103,
        "c++": 105,
        "java": 91,
        "c#": 51,
        "f#": 87,
        "go": 107,
        "rust": 108,
        "php": 98,
        "ruby": 72,
        "haskell": 61,
        "typescript": 101,
        "javascript": 102,
        "sql": 82,
        "bash": 46,
        "fortran": 59,
        "visual basic.net": 84,
        "kotlin": 111,
        "r": 99,
        "swift": 83,
        "cobol": 77,
        "perl": 85,
        "pascal": 67,
        "octave": 66,
        "assembly": 45,
        "lua": 64,
        "ocaml": 65,
        "common lisp": 55,
        "erlang": 58,
        "elixir": 57,
        "prolog": 69,
        "d": 56,
        "basic": 47,
        "dart": 90,
        "clojure": 86,
        "groovy": 88,
        "scala": 112,
        "objective-c": 79,
        "plain text": 43
    };

    return lang[language.toLowerCase().trim()];
};

//returns the status description as per the online compiler . io judge0 compatible api 
const getStatusDescription = (status_id)=>{

    const description = {
            1: "In Queue",
            2: "Processing",
            3: "Accepted",
            4: "Wrong Answer",
            5: "Time Limit Exceeded",
            6: "Compilation Error",
            7: "Runtime Error (SIGSEGV)",
            8: "Runtime Error (SIGXFSZ)",
            9: "Runtime Error (SIGFPE)",
            10: "Runtime Error (SIGABRT)",
            11: "Runtime Error (NZEC)",
            12: "Runtime Error (Other)",
            13: "Internal Error",
            14: "Exec Format Error"
    };

    return description[status_id] ; 
}
    
//this utility functions is used to submit a batch of test cases to onlinecompiler.io 
const submitBatch =  async (submission)=>{

    try
    {
        const apiRoute = "/submissions/batch" ; //onlince compiler . io route to use judge0 compatible api 
        const options = {
            method: "POST",
            url: process.env.JUDGEO_COMPATIBLE_BASE_URL+apiRoute,
            params: {
                base64_encoded: "false"
            },

            headers: {
                "X-Auth-Token": process.env.ONLINECOMPILER_API_KEY,
                "Content-Type": "application/json"
            },
            data: {
                submissions: submission
            }
        };

        async function fetchData() {
            try {
                const response = await axios.request(options);
                return response.data ; 
            } 
            catch (error){
                console.error(error.response?.data || error.message);
            }
        }

        return await fetchData();
    }
    catch(err)
    {
        console.log("utils.problemUtility.submitBatch error") ;
        res.status(500).json({
            error : `Error:${err}`
        })
    }
}

//this utility function is used to submit array of tokens in order to get the status of the result of tested test cases on the server
const submitToken = async(resultTokens)=>{

    async function waiting(timePeriod)
        {
            setTimeout(()=>{
                return 1 ; 
            } , timePeriod) ; 
        }
   try{
        const waitTimePeriod = 1000 ; //time period to call fetch after all test cases have not been executed 
        const apiRoute = "/submissions/batch" ;

        const options = {
            method: "GET",
            url: process.env.JUDGEO_COMPATIBLE_BASE_URL+apiRoute,
            params: {
                tokens: resultTokens.join(","),//converting all tokens stored in array into a single string separated by comma
                base64_encoded: "false",
                fields: "*"
            },
            headers: {
                "X-Auth-Token": process.env.ONLINECOMPILER_API_KEY,
                "Content-Type": "application/json"
            }
        };

        async function fetchData(){
            try {
                const response = await axios.request(options);
                return response.data ; 
            } 
            catch(error){
                console.error(error.response?.data || error.message);
            }
        }
    
        while(true) //fetch the result untill all test cases have not been executed 
        {
            const result =  await fetchData();
            const isResultObtained = result.submissions.every((r)=> r.status_id>2) ;  // check each test cases gets fully executed or not ( like they should no be in queue or processing since for stauts_id<2 means theat) 
            if(isResultObtained)
                return result.submissions ; 

            //wating functions waiting 1 second before again calling the fetchData function
            await waiting(waitTimePeriod) ; 
        }

   }
   catch(err)
   {
        console.log("utils.problemUtility.submitToken error") ; 
        res.status(500).json({
            error : `Error :${err}`
        })
   }
    
};


module.exports= {getLanguageById , submitBatch , submitToken , getStatusDescription} ; 