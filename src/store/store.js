/**
 * Store Configuration - Sets up the Redux store for the application.
 * 
 * Author: Harish A, Ansh
 * Date Created: 06-09-2024
 * 
 * This file configures the Redux store using `configureStore` from Redux Toolkit. 
 * It combines reducers into the store and makes it available for the application.
 */

import { configureStore } from "@reduxjs/toolkit";
import newUserReducer from '../features/user/newUserSlice';
import resetPasswordReducer from '../features/user/resetPasswordUserSlice';

// Create and configure the Redux store
const store = configureStore({
    reducer: {
        newUser: newUserReducer,  // Add the newUser reducer to the store
        updatedUser: resetPasswordReducer, // Add the reset password reducer to the store
    }
});

export default store;
