import { configureStore } from '@reduxjs/toolkit';
import filmReducer from '../features/films/filmSlice.js';
import authReducer from '../features/auth/authSlice.js';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    films: filmReducer,
  },
});