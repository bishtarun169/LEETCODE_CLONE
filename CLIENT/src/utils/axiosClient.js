import axios from 'axios' ; 
import dotenv from 'dotenv' ;
dotenv.config() ; 


const axiosClient = axios.create({
    baseUrl :   process.env.AXIOS_BASE_URL , 
    withCredentials : true , 
    header : {
        'Content-Type' : 'application/json'
    }


}) ;

export default axiosClient ; 