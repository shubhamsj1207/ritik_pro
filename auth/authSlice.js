import {createSlice,createAsyncThunk} from '@reduxjs/toolkit';
import axios from '../utlils/axiosInstance';

const initialState={
    user:null,
    token:localStorage.getItem('token') || null,
    loading:false,
    error:false,
    message:null,
    userlist:[]
}


export const registerUser=createAsyncThunk('auth/registeruser',async(userData,thunkAPI)=>{
    try{
        const res=await axios.post('/auth/save',userData);
        console.log(res);
        return res.data
    }catch(err){
        return thunkAPI.rejectWithValue(
        err.response ?. data?.message || 'registration failed'
        )
    }
});

export const loginuser=createAsyncThunk('auth/login', async(credentials,thunkAPI)=>{
try{
    const res = await axios.post('/auth/login',credentials)
    console.log(res)
    const {token,user}=res.data.data;
    localStorage.setItem('token', token)
    return {token,user}
}catch(err){
    return thunkAPI.rejectWithValue(
        err.response?.data?.message
    )
}
})

const authSlice=createSlice({
    name:'auth',
    initialState,
    reducers:{
        logout(state){
            localStorage.removeItem('token')
            state.token=null;
            state.user=null;
            state.message=null;
            state.error=null;
        },clearError(state){
            state.error=null
        },clearMessage(state){
            state.message=null
        }
    },
    extraReducers:(builder)=>{
        builder.addCase(registerUser.pending,(state)=>{
            state.loading=true;
            state.error=null;
            state.message=null
        })
        .addCase(registerUser.fulfilled,(state)=>{
            state.loading=false;
            state.message='registration successful'
                })
                .addCase(registerUser.rejected,(state,action)=>{
                    state.loading=false,
                    state.error=action.payload,
                    state.message=null

                })
                    .addCase(loginuser.pending,(state)=>{
                        state.loading=true;
                        state.error=null;
                        state.message=null
                    })
                    .addCase(loginuser.fulfilled,(state,action)=>{
                        state.loading=false;
                        state.token=action.payload.token;
                        state.user=action.payload.user;
                        state.message='login successful'
                    })
                    .addCase(loginuser.rejected,(state,action)=>{
                        state.loading=false;
                        state.error=action.payload;
                        state.message=null
                    })
    
    
            }

})



export const {logout,clearError,clearMessage}=authSlice.actions
export default authSlice.reducer