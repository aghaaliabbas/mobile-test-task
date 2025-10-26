import {configureStore} from '@reduxjs/toolkit';
import ipDataReducer from './slices/ipDataSlice';

export const store = configureStore({
  reducer: {
    ipData: ipDataReducer
  },
});

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;


