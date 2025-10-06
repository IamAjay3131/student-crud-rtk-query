import { configureStore } from "@reduxjs/toolkit";
import { studntApi } from "../features/studentSlice";

 export const store = configureStore({
    reducer : {
        [studntApi.reducerPath] : studntApi.reducer,
    },
    middleware : (getDefaultMiddleware) => 
        getDefaultMiddleware().concat(studntApi.middleware),
 });