import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const cartSlice = createSlice({
    name:"cart",
    initialState,
    reducers:
    {
        addItem : ((state,action) => {
            const existingItem = state.find(item => item.name === action.payload.name);

            if(existingItem)
            {
                existingItem.quantity += 1;
            }
            else
            {
                state.push(action.payload)    
            }
        }),
        emptyCart : (state => {state.splice(0
        )}),
        deleteItem: (state, action) => {
            const selctedItem = state.find(item => item.id === action.payload);

            if(selctedItem.quantity > 1)
            {
                selctedItem.quantity -= 1;
            }
            else
            {
                return state.filter(item => item.id !== action.payload);
            }
        }
    }
})

export const { addItem,emptyCart,deleteItem } = cartSlice.actions;
export default cartSlice.reducer;