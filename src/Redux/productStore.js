import { configureStore } from "@reduxjs/toolkit";
import productSlice from './slice/productSlice'
import whishListSlice from './slice/whishListSlice'
import cartSlice from './slice/cartSlice'

const productStore= configureStore({
    reducer:{
        productReducer:productSlice,
        whishlistReducer:whishListSlice,
        cartReducer:cartSlice
    }
})

export default productStore