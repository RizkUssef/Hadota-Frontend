import { asyncThunkCreator, createAsyncThunk, createSlice } from "@reduxjs/toolkit";


export const users = createAsyncThunk("counter/users", function(){
    return  fetch('http://127.0.0.1:8000/api/user').then((res)=>{ return res.json()}).catch((res)=>{console.log(res)});
    });
const counterSlice = createSlice({
    name: "counter",
    initialState: {
        count: 0,
        name: "pop",
        user:""
    },
    reducers: {
        increment: (state,action) => {
            state.count += action.payload;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        reset: (state) => {
            state.count = 0;
        },
    },
    // extraReducers:function(builder){
    //     builder.addCase(users.fulfilled,function(state,action){
    //         console.log(action.payload.data[0].email);
    //         // console.log(state);
    //         // console.log("pop");
    //     })
    // }
});

export const { increment, decrement, reset } = counterSlice.actions;
export default counterSlice.reducer;