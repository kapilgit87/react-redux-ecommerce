import {configureStore} from '@reduxjs/toolkit';
import addtocart from './CartSlice';
import ProductReducer from './ProductSlice'

export const store=configureStore({
      reducer:{
        ProductSlice:ProductReducer,
        cart:addtocart
      }
})