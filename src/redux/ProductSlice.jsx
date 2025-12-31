import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';

export const fetchapi = createAsyncThunk('product/fetch', async () => {
  const url = "https://dummyjson.com/products";
  const response = await fetch(url);
  const data = await response.json();
  return data.products; 
});



const initialState={
    items:[],
    status:undefined,
    error:null
}


const ProductSlice=createSlice({
     name:'ProductSlice',
     initialState,
    extraReducers: (builder) => {
    builder
      .addCase(fetchapi.pending, (state) => {
        state.status = 'loading';
      })
     .addCase(fetchapi.fulfilled, (state, action) => {
  state.status = 'succeeded';
  state.items = Array.isArray(action.payload) ? action.payload : [];
});
    }
})


export default ProductSlice.reducer;