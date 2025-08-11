/**
 * newUserSlice - Redux slice for managing the state of newly created users.
 * 
 * Author: Harish A
 * Date Created: 06-09-2024
 * 
 * This slice manages a boolean state to track whether a new user has been created.
 * It provides actions to update the state when a new user is created and reset it.
 */

import { createSlice } from "@reduxjs/toolkit";

// Initial state for the new user slice
const initialState = false;

const newUserSlice = createSlice({
    name: 'newUser',  // Name of the slice
    initialState,      // Initial state of the slice
    reducers: {
        /**
         * newUserCreated - Action to update the state to indicate a new user has been created.
         * 
         * @param {boolean} state - The current state of the slice (boolean).
         * @returns {boolean} - Returns `true` to indicate a new user was created.
         */
        newUserCreated(state) {
            return true;  // Set the state to true when a new user is created
        },

        /**
         * resetUserCreated - Action to reset the state, indicating that no new user was created.
         * 
         * @param {boolean} state - The current state of the slice (boolean).
         * @returns {boolean} - Returns `false` to reset the new user creation state.
         */
        resetUserCreated(state) {
            return false;  // Reset the state to false
        }
    }
});

// Export the actions for dispatching in components
export const { newUserCreated, resetUserCreated } = newUserSlice.actions;

// Export the reducer to be included in the store
export default newUserSlice.reducer;
