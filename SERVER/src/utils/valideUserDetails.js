const validator = require('validator') ; 

const validateUserDetails = (data)=>{

        const mandatory_data = ['first_name' , 'password' , 'email_id'] ; 


        //chek all mandatory fields are present or not 
        const isAllowed = mandatory_data.every((k)=> Object.keys(data).includes(k)) ; 

        
        if(!isAllowed)
        {
            throw new Error(`Fields missing`) ; 
        }

        if(!validator.isEmail(data.email_id)) 
        {
            throw new Error(`Invalid Email`) ; 
        }

        if(!validator.isStrongPassword(data.password))
        {
            throw new Error(`Weak Password`) ; 
        }

        if (data.first_name.length < 3 || data.first_name.length > 30)
        {
            throw new Error("First name must be between 3 and 30 characters.");
        }


} ; 


module.exports = validateUserDetails ; 