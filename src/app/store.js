import { configureS } from "@reduxjs/toolkit";
import couunterReducer from "../feature/counter/counterSlice.js";

export const store = configureStore({ 
  reducer: { 
    counter: counterReducer 
} 
}); 