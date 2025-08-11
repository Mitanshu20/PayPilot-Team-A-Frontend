/**
 * resetPasswordUserSlice - Redux slice for managing the state of user validation and password update.
 *
 * Author: Ansh
 * Date Created: 09-09-2024
 *
 * This slice manages two main states:
 * - `isUserValidated`: Tracks if the user has been validated (after OTP verification).
 * - `isPasswordUpdated`: Tracks if the password has been successfully updated.
 *
 * It includes actions to update these states and reset them when necessary.
 */

import { createSlice } from '@reduxjs/toolkit';

// Initial state for the slice
const initialState = {
	isUserValidated: false, // Tracks whether the user has been validated
	isPasswordUpdated: false, // Tracks whether the password has been updated
};

/**
 * resetPasswordUserSlice - The slice responsible for handling user validation and password update states.
 *
 * This slice provides actions to mark the user as validated (`userValidated`),
 * to mark the password as updated (`passwordUpdated`), and to reset the password updated state (`resetPasswordUpdated`).
 */
const resetPasswordUserSlice = createSlice({
	name: 'updatedUser', // Name of the slice
	initialState, // Initial state for the slice
	reducers: {
		/**
		 * userValidated - Action to set the state as true when the user has been validated.
		 *
		 * @param {Object} state - The current state of the slice.
		 */
		userValidated(state) {
			state.isUserValidated = true; // Set `isUserValidated` to true
		},

		/**
		 * passwordUpdated - Action to set the state as true when the password has been successfully updated.
		 *
		 * @param {Object} state - The current state of the slice.
		 */
		passwordUpdated(state) {
			state.isPasswordUpdated = true; // Set `isPasswordUpdated` to true
		},

		/**
		 * resetPasswordUpdated - Action to reset the `isPasswordUpdated` state to false.
		 * This can be used after the password update process is completed,
		 * and we want to allow for future updates.
		 *
		 * @param {Object} state - The current state of the slice.
		 */
		resetPasswordUpdated(state) {
			state.isPasswordUpdated = false; // Reset `isPasswordUpdated` to false
		},
	},
});

// Export the action creators to dispatch them in components
export const { userValidated, passwordUpdated, resetPasswordUpdated } = resetPasswordUserSlice.actions;

// Export the reducer to be included in the Redux store
export default resetPasswordUserSlice.reducer;
