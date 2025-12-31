import { createSlice } from "@reduxjs/toolkit";


const initialState = {
items:localStorage.getItem('cart')?JSON.parse(localStorage.getItem('cart')):[]
};


const CartSlice=createSlice({
    name:"addtocart",
    initialState,
    reducers:{
        addItem:(state,action)=>{
            console.log(action);
            state.items.push(action.payload);

            localStorage.setItem('cart',JSON.stringify(state.items));
            

        },
       removeItem: (state, action) => {
  const updatedItems = state.items.filter(
    (item) => item.id !== action.payload
  );

  state.items = updatedItems;
  localStorage.setItem("cart", JSON.stringify(updatedItems));
},

       clearAllItem: (state) => {
  state.items = []; 
  localStorage.removeItem("cart"); // localStorage se bhi remove
}

    }
})

export const {addItem,removeItem,clearAllItem} =CartSlice.actions;

export default CartSlice.reducer;