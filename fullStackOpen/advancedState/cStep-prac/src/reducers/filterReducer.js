import { createSlice } from '@reduxjs/toolkit';

const filterSlice = createSlice({
  name: 'filter',
  initialState: '',
  reducers: {
    filterChange(state, action) {
      return action.payload;
    },
  },
}); //


export const { filterChange } = filterSlice.actions; // auto generated actions stored here

export default filterSlice.reducer; // reducer stored here
