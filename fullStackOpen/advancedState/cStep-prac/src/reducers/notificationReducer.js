import { createSlice } from '@reduxjs/toolkit';

const notificationSlice = createSlice({
  name: 'notification',
  initialState: '🌍Hello world👋',
  reducers: {
    setNotification: (state, action) => action.payload, //
    clearNotification: () => '🌍Hello world👋',
  },
});

export const { setNotification, clearNotification } = notificationSlice.actions;

export default notificationSlice.reducer;
