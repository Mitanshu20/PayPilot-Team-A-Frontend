/**
 * SignUpService - Service for handling user registration validation and verification.
 * 
 * Author: Ananya Kundu
 * Date Created: 06-09-2024
 *
 * This service includes functions to validate user input data from the registration form 
 * and to verify user details by communicating with the backend API. It ensures that the 
 * provided information meets the necessary criteria before submitting the data for user 
 * creation.
 */
import axios from 'axios';

const backendURL = process.env.REACT_APP_BACKEND_URL;


/**
 * Validates the user input data from the registration form.
 * 
 * @param {Object} formData - The data from the registration form.
 * @param {string} formData.email - The email address entered by the user.
 * @param {string} formData.userId - The user ID entered by the user.
 * @param {string} formData.password - The password entered by the user.
 * @param {string} formData.confirmPassword - The confirmation password entered by the user.
 * @param {string} formData.panDetails - The PAN details entered by the user.
 * @param {string} formData.bankAccountNumber - The bank account number entered by the user.
 * @param {string} formData.ifscCode - The IFSC code of the user's bank.
 * @param {string} formData.bankingPartner - The banking partner associated with the user.
 * @returns {string} - An error message if validation fails, otherwise an empty string.
 * 
 * This function performs the following validations:
 * - Email format using a regular expression pattern.
 * - User ID should not be empty.
 * - Password should be 8-16 characters long, containing at least one letter, one number, and one special character.
 * - Confirm Password should match the Password.
 * - PAN Details should follow the standard PAN format (5 letters, 4 digits, 1 letter).
 * - Bank Account Number should not be empty.
 * - IFSC Code should match the required pattern.
 * - Banking Partner field should not be empty.
 */
export const validateUser = (formData) => {
    const { email, userId, password, confirmPassword, panDetails, bankAccountNumber, ifscCode, bankingPartner } = formData;
    
    // Email validation using a regular expression pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
        return 'Please enter a valid email address.';
    }

    // User ID validation to check if it's not empty
    if (userId.trim().length === 0) {
        return 'User ID is required.';
    }

    // Password validation to ensure it meets the required criteria
    const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
    if (!passwordPattern.test(password)) {
        return 'Password must be 8-16 characters long and include at least one letter, one number, and one special character.';
    }

    // Confirm Password validation to ensure it matches the password
    if (password !== confirmPassword) {
        return 'Passwords do not match.';
    }

    // PAN Details validation using a regular expression pattern
    const panPattern = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panPattern.test(panDetails)) {
        return 'Please enter a valid PAN number.';
    }

    // Bank Account Number validation to check if it's not empty
    if (bankAccountNumber.trim().length === 0) {
        return 'Bank account number is required.';
    }

    // IFSC Code validation using a regular expression pattern
    const ifscPattern = /^[A-Z]{4}0[A-Z0-9]{6}$/;
    if (!ifscPattern.test(ifscCode)) {
        return 'Please enter a valid IFSC code.';
    }

    // Banking Partner validation to check if it's not empty
    if (bankingPartner.trim().length === 0) {
        return 'Banking partner is required.';
    }

    // If all validations pass, return an empty string
    return '';
}

/**
 * Verifies the user details by sending them to the backend API.
 * 
 * @param {Object} user - The user data to be verified.
 * @returns {string} - An error message if the user already exists or if there's an unexpected error. 
 *                     Returns an empty string if the user is successfully created.
 * 
 * This function performs the following actions:
 * - Sends a POST request to the backend API with the user data.
 * - Checks if the user already exists (HTTP 409 Conflict) and returns an appropriate message.
 * - Confirms if the user is successfully created (HTTP 201 Created).
 * - Handles unexpected status codes and network errors gracefully.
 */
export const verifyUser = async (user) => {
    try {
        user.email = user.email.toUpperCase();
        // Send a POST request to the server to register the user
        const response = await axios.post(`${backendURL}/register`, user);

        // Check if the user already exists (HTTP 409 Conflict)
        if (response.status === 409) {
            return response.data || 'User with the given details already exists.';
        }

        // Check if the user is successfully created (HTTP 201 Created)
        if (response.status === 201) {
            return '';
        }

        // Handle unexpected status codes
        return 'An unexpected error occurred. Please try again later.';

    } catch (error) {
        // Handle network errors or other unexpected issues
        if (error.response && error.response.status === 409) {
            return error.response.data || 'User with the given details already exists.';
        }

        console.error('Error verifying user:', error);
        return 'A network error occurred. Please check your connection and try again.';
    }
}
