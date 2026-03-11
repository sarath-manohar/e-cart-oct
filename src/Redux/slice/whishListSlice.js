import { createSlice } from "@reduxjs/toolkit";


const whishListSlice= createSlice({
    name:"whishlist",
    initialState:{
        whislist:[]
    },
    reducers:{
        addToWishlist:(state,action)=>{
                state.whislist.push(action.payload)
        },
        removeWishlist:(state,action)=>{
                state.whislist=state.whislist.filter(item=>item.id!==action.payload)
        },
    }
})

export const{addToWishlist,removeWishlist}=whishListSlice.actions
export default whishListSlice.reducer