/**
 * Module for handling user profile data validation, retrieval, and updates.
 * This module provides functions for:
 * 1. Validating the profile edit form data.
 * 2. Fetching user information from the backend.
 * 3. Updating user profile information in the backend.
 *
 * External Dependencies:
 * - axios: For making HTTP requests.
 * - getAuthenticatedUser: For fetching the currently authenticated user's token.
 *
 * Author: Harish A
 * Date Created: 11-09-2024
 */

import axios from "axios"; // External module 'axios' for making HTTP requests
import { getAuthenticatedUser } from "./auth"; // Module to get the authenticated user's token

const backendURL = process.env.REACT_APP_BACKEND_URL; // Backend URL fetched from environment variables

/**
 * Validates the profile edit form data.
 * 
 * @param {Object} formData - Form data containing user input for profile details
 * @param {string} formData.email - User's email address
 * @param {string} formData.panDetails - User's PAN number
 * @param {string} formData.bankAccountNumber - User's bank account number
 * @param {string} formData.ifscCode - IFSC code of the bank
 * @param {string} formData.bankingPartner - User's banking partner name
 * @returns {string} Returns an error message if validation fails, otherwise returns an empty string.
 */
export const validateEditProfileData = (formData) => {
    const { email, panDetails, bankAccountNumber, ifscCode, bankingPartner } = formData; // Destructuring formData object

    // Email validation - Checking if the email follows a valid email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return 'Please enter a valid email address.';
    }

    // PAN Details validation - Validating the PAN format (5 letters, 4 digits, 1 letter)
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panPattern.test(panDetails)) {
        return 'Please enter a valid PAN number.';
    }

    // Bank Account Number validation - Ensuring the bank account number is not empty
    if (bankAccountNumber.trim().length === 0) {
        return 'Bank account number is required.';
    }

    // IFSC Code validation - Validating the IFSC code format (4 letters, 0, 6 alphanumeric)
    const ifscPattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscPattern.test(ifscCode)) {
        return 'Please enter a valid IFSC code.';
    }

    // Banking Partner validation - Ensuring the banking partner name is not empty
    if (bankingPartner.trim().length === 0) {
        return 'Banking partner is required.';
    }

    return ''; // No validation errors, returning an empty string
};

/**
 * Fetches user information from the server based on userId.
 * 
 * @param {string} userId - The ID of the user whose information is to be fetched
 * @returns {Object} Returns an object with either the user data or an error message
 */
export const getUserInfo = async (userId) => {
    let errors = ""; // Variable to store error messages
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token

        // Making GET request to fetch user information
        const response = await axios.get(`${backendURL}/search/${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });

        // Returning the fetched user data
        return { error: "", user: response.data };
    } catch (error) {
        errors = "An unexpected error occurred"; // Error handling for unexpected errors
        return { error: errors, user: {} }; // Return error and empty user object
    }
};

/**
 * Updates the user profile information.
 * 
 * @param {Object} userData - User data to be updated
 * @returns {Object} Returns an object indicating whether the update was successful or not
 * @throws Will throw an error if the update fails
 */
export const updateUserInfo = async (userData) => {
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token

        // Making PUT request to update user information
        const response = await axios.put(`${backendURL}/editProfile`, userData, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });

        // If the update is successful, return status as true
        if (response.status === 200)
            return { error: {}, status: true };
    } catch (error) {
        // Throwing an error with a message if the update fails
        throw new Error(error.response?.data || 'Error while updating the profile');
    }
};
