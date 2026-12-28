import { useForm } from 'react-hook-form';

function Signup()
{
    
    const {register,handleSubmit,formState: { errors }} = useForm();
    const submittedData = (data)=>{
        console.log(data) ; 
    }

    return (
        <>
            <form onSubmit={handleSubmit(submittedData)}>
                <input {...register('email_id')} placeholder='Enter Your Email Id'/>
                <input {...register('first_name')} placeholder="Enter Your First Name"/>
                <input {...register('password')} placeholder='Enter Your Password'/>
                <button className="btn btn-outline btn-accent">Signup</button>
            </form>
        </>
    )
}


export default Signup ; 