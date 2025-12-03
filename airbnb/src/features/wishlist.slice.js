import { createSlice } from '@reduxjs/toolkit'

export const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: {
    items: [],
  },
  reducers: {
    addToWishlist: (state, action) => {
      
      const index = state.items.findIndex(
        (item) => item['id'] == action.payload.id
      )
      if (index == -1) {   // index == -1: the property does not exist in wishlist collection
        state.items.push(action.payload)
      }
    },
    removeFromWishlist: (state, action) => {
      
      const index = state.items.findIndex(
        (item) => item['id'] == action.payload.id  // find the index of an item based on its id
      )
      state.items.splice(index, 1)// remove the item using index
      
    },
  },
})

// export all actions
export const { addToWishlist, removeFromWishlist } = wishlistSlice.actions

// export default reducer
export default wishlistSlice.reducer
