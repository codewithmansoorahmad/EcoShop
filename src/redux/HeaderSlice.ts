import { createSlice, type PayloadAction } from "@reduxjs/toolkit";


const initialState:{inputVal:string,categoryName:string}={
        inputVal:"",
        categoryName:"",

    }
const HeaderSlice=createSlice({
    name:"header",
  initialState,
    reducers:{
       getInput:(state,action:PayloadAction<string>)=>{
        state.inputVal=action.payload
       },
       getCategoryName:(state,action:PayloadAction<string>)=>{
        state.categoryName=action.payload
       }
    }
})
export default HeaderSlice.reducer
export const {getInput,getCategoryName}=HeaderSlice.actions