const mongoose = require('mongoose') ; 
const {Schema} = mongoose ; 


const userSchema = new Schema({
    first_name : {
        type : String ,
        required : true ,
        minLength : 3 ,
        maxLength : 30 , 
    },
    last_name :{
        type : String , 
        minLength : 3 ,
        maxLength : 20 
    },
    email_id:{
        type : String,
        required : true ,
        unique : true , 
        trim : true , 
        lowercase : true , 
        immutable : true 
    },
    age : {
        type : Number,
        min : 6 ,
        max : 80 
    },
    role : {
        type : String , 
        enum : ['user' , 'admin'] ,
        default: "user"
    },
    problemsSolved  : {
        type : [
            {
                type : Schema.Types.ObjectId,
                ref : "problem"
            } 
        ] ,
        default: []
    },
    password : {
        type : String, 
        required : true 
    }
}, {timestamps : true});


userSchema.post('findOneAndDelete', async (userInformation)=>{
    
    //after the user is deleted from the collection delete all of its related submission in the submission collection
    if(userInformation)
        await mongoose.model('submission').deleteMany({userId : userInformation._id}) ; 
});


const User = mongoose.model("user" , userSchema) ; 

module.exports = User ; 






