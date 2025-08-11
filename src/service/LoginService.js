/**
 * LoginService - Service for handling login, OTP validation, and password reset.
 *
 * Author: Ansh, Akshara
 * Date Created: 06-09-2024
 *
 * This service includes functions to validate user credentials, handle OTP generation and verification,
 * and manage password reset processes by communicating with the backend API. It ensures that the
 * user is authenticated securely before allowing access and also facilitates resetting forgotten passwords
 * through OTP validation.
 *
 */
import axios from 'axios';
import { setAuthenticatedUser} from './auth';

const backendURL = process.env.REACT_APP_BACKEND_URL; // Backend URL from environment variables


/**
 * validateLogin - Validates the user's credentials by sending a POST request to the backend API.
 *
 * @param {string} userId - The user ID or email.
 * @param {string} password - The user's password.
 * @returns {Promise<{error: Object, user: Object}>} - An object containing validation errors or user data.
 */
export const validateLogin = async ({ userId, password }) => {
	const errors = {};
	userId=userId.toUpperCase();
	// Client-side validation: Check if userId and password are provided
	if (!userId.trim()) {
		errors.userId = 'UserID is required';
	}
	if (!password) {
		errors.password = 'Password is required';
	}

	// If there are client-side errors, return them immediately
	if (Object.keys(errors).length > 0) {
		return { error: errors, user: {} }; // Return errors and an empty user object
	}

	try {
		// Send POST request to the backend for credential validation
		const response = await axios.post(`${backendURL}/validateCredentials`, {
			usernameoremail: userId,
			password: password,
		});

		return { error: {}, user: response.data }; // Return the user data on success
	} catch (error) {
		// Handle server-side errors and network issues
		if (error.response) {
			if (error.response.status === 401) {
				errors.credentials = 'Invalid UserId/password';
			}
			else if (error.response.status === 700) {
				errors.credentials = 'Invalid UserId/password ';
			} else {
				errors.general = 'An unexpected error occurred';
			}
		} else {
			errors.general = 'An error occurred while validating credentials';
		}

		console.error('Error during credential validation:', error);
		return { error: errors, user: {} }; // Return errors and an empty user object
	}
};

/**
 * OtpValidation - Validates the OTP by sending a POST request to the backend API.
 *
 * @param {Object} user - The validated user object.
 * @param {string} otp - The OTP entered by the user.
 * @returns {Promise<Object>} - An object containing validation errors, if any.
 */
export const OtpValidation = async ({ user, otp }) => {
	const errors = {};

	// Client-side validation: Check if OTP is provided
	if (!otp || !otp.trim()) {
		errors.otp = 'OTP not entered';
		return errors;
	}

	try {
		// Send POST request to the backend to verify the OTP
		const response = await axios.post(`${backendURL}/Login`, {
			user: user,
			otp: otp,
		});

		if (response.status !== 200) {
			errors.general = 'OTP verification failed';
			console.log('OTP verification failed:', response.data);
		} else {
			const token = response.data.token || response.data;
			setAuthenticatedUser(token); // Store the token for future authenticated requests
		}
	} catch (error) {
		console.error('Error during OTP validation:', error);
		errors.general = 'An error occurred while validating OTP.';
	}

	return errors;
};

/**
 * GenerateOtp - Sends a request to generate OTP for a validated user.
 *
 * @param {Object} userDetails - The validated user details.
 * @returns {Promise<Object>} - The response data from the API.
 */
export const GenerateOtp = async (userDetails) => {
	try {
		const response = await axios.post(`${backendURL}/generateOtp`, {
			userId: userDetails.userId,
			email: userDetails.email,
			password: userDetails.password,
			panDetails: userDetails.panDetails,
			bankAccountNumber: userDetails.bankAccountNumber,
			ifscCode: userDetails.ifscCode,
			bankingPartner: userDetails.bankingPartner,
		});

		return response.data; // Return the OTP generation response
	} catch (error) {
		throw new Error(error.response?.data || 'Error occurred while generating OTP');
	}
};

/**
 * validateUserForgotPassword - Validates the user's credentials for forgot password by sending a POST request to the backend API.
 *
 * @param {string} userId - The user ID.
 * @param {string} email - The email associated with the user.
 * @returns {Promise<Object>} - The validated user data if successful, null otherwise.
 */
export const validateUserForgotPassword = async (userId, email) => {
	const errors = {};
	try {
		email=email.toUpperCase();
		const response = await axios.post(`${backendURL}/forgotPasswordValidate`, {
			userId: userId,
			userEmail: email,
		});

		if (response.status === 200) {
			return response.data; // Return validated user data
		} else {
			return null;
		}
	} catch (error) {
		// Handle server-side errors and network issues
		if (error.response) {
			if (error.response.status === 700) {
				errors.credentials = 'Invalid UserId/Email';
			}
			else if (error.response.status === 701) {
				errors.credentials = 'Invalid UserId/Email';
			} else {
				errors.general = 'An unexpected error occurred';
			}
		} else {
			errors.general = 'Error during validation:';
		}

		console.error('Error during validation:', error);
		return { error: errors}; // Return errors and an empty user object
	}
	
};

/**
 * verifyOtpForgotPassword - Verifies the OTP for the forgot password flow by sending a POST request to the backend API.
 *
 * @param {Object} user - The validated user object.
 * @param {string} otp - The OTP entered by the user.
 * @returns {Promise<boolean>} - True if OTP is valid, false otherwise.
 */
export const verifyOtpForgotPassword = async (user, otp) => {
	try {
		const response = await axios.post(`${backendURL}/forgotPasswordVerify`, {
			user: user,
			otp: otp,
		});

		return response.status === 200; // Return true if OTP verification is successful
	} catch (error) {
		console.error('Error during OTP verification:', error);
		throw error;
	}
};

/**
 * resetPassword - Sends a request to reset the user's password by sending a PUT request to the backend API.
 *
 * @param {Object} user - The user object containing the userId and other details.
 * @param {string} newPassword - The new password entered by the user.
 * @returns {Promise<Object>} - A response object from the API.
 */
export const resetPassword = async (user, newPassword) => {
	try {
		const response = await axios.put(`${backendURL}/forgotPasswordReset`, {
			user: user,
			newPassword: newPassword,
		});

		return response;
	} catch (error) {
		throw new Error(error.response?.data || 'Error occurred while resetting password');
	}
};
