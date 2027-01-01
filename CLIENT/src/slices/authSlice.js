import {createSlice , createAsyncThunk} from '@reduxjs/toolkit' ; 
import axiosClient from '../utils/axiosClient' ; 


export const registerUser = createAsyncThunk(
    'auth/register' ,//sliceName/apiName
    async (userFormData , {rejectWithValue})=>{
        try{
            const response = await axiosClient.post('/user/register' , userFormData) ; //call the api and register the user
            return response.data.user  ; 
        }
        catch(error)
        {
            rejectWithValue(err) ; 
        }

    },
);

export const loginUser = createAsyncThunk(
    'auth/login' ,//sliceName/apiName
    async (userLoginCredentials , {rejectWithValue})=>{
        try{
            const response = await axiosClient.post('/user/login' , userLoginCredentials) ; //call the api and login the user
            return response.data.user  ; 
        }
        catch(error)
        {
            rejectWithValue(err) ; 
        }

    },
);

export const checkAuth = createAsyncThunk(
    'auth/check' ,//sliceName/apiName
    async ( _ , {rejectWithValue})=>{
        try{
            const response = await axiosClient.get('/user/checkUser') ; //call the api and check the user if authenticated
            return response.data.user  ; 
        }
        catch(error)
        {
            rejectWithValue(err) ; 
        }

    },
);

export const logoutUser = createAsyncThunk(
    'auth/logout' ,//sliceName/apiName
    async (_, {rejectWithValue})=>{
        try{
            await axiosClient.post('/user/logout' ) ; //call the api and login the user
            return null  ; 
        }
        catch(error)
        {
            rejectWithValue(err) ; 
        }

    },
);




export const authSlice = createSlice({
    name : 'authSlice' , 
    initialState : {
        loading : false ,
        isAuthenticated : false , 
        user : null , 
        error : null 
    },

    reducers : {} , 
    extraReducers : (builder)=>{
        builder
            //cases for register 
            .addCase(registerUser.pending , (state)=>{
                state.loading = true ,
                state.error = null 
            })
            .addCase(registerUser.fulfilled , (state , action)=>{
                state.loading = false ,
                state.isAuthenticated = !!action.payload ,//in any case if request is fullfilled but backend has some error in code and it sends an empty object to frontend then also user will not be authenticated
                state.user = action.payload  //store the data sent by backend in redux store
            })
            .addCase(registerUser.rejected , (state , action)=>{
                state.loading = false ,
                state.isAuthenticated = false , 
                state.user = null , 
                state.error = action.payload?.message ? action.payload.message : 'Something went wrong'
            })
            //cases for login 
            .addCase(loginUser.pending, (state)=>{
                state.loading = true ,
                state.error = null 
            })
            .addCase(loginUser.fulfilled , (state , action)=>{
                state.loading = false , 
                state.isAuthenticated = !!action.payload ,
                state.user = action.payload 
            })
            .addCase(loginUser.rejected , (state , action)=>{
                state.loading = false ,
                state.isAuthenticated = false ,
                state.user = null , 
                state.error = action.payload?.message || 'Something went wrong'
            })
            //check auth cases
            .addCase(checkAuth.pending , (state)=>{
                state.loading = true , 
                state.error = null 
            })
            .addCase(checkAuth.fulfilled , (state , action)=>{
                state.loading = false , 
                state.isAuthenticated = !!action.payload ,
                state.user = action.payload 
            })
            .addCase(checkAuth.rejected , (state , action)=>{
                state.loading = false , 
                state.isAuthenticated = false ,
                state.user = null , 
                state.error = action.payload?.message || 'Something went wrong'
            })
            //logout cases
            .addCase(logoutUser.pending , (state)=>{
                state.loading = true , 
                state.error = null 
            })
            .addCase(logoutUser.fulfilled , (state , action)=>{
                state.loading = false ,
                state.isAuthenticated = false ,
                state.user = null , 
                state.error = null 
            })
            .addCase(logoutUser.rejected , (state , action)=>{
                state.loading = false , 
                state.isAuthenticated = false ,
                state.error = action.payload?.message || 'Something went wrong'
                state.user = null 
            })

    }
})


export default authSlice.reducer ;
