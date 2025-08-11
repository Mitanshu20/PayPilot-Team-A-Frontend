/**
 * Auth Service - Functions for handling user authentication and token management.
 * 
 * Author: Harish A
 * Date Created: 06-09-2024
 * 
 * This service provides utility functions for checking if a user is authenticated,
 * retrieving the authenticated user's details, and logging out by removing the authentication token.
 */

import { jwtDecode } from "jwt-decode";

/**
 * setAuthenticatedUser - Stores the authentication token in sessionStorage.
 * 
 * @param {string} token - The JWT token to be stored for the authenticated user.
 */
export const setAuthenticatedUser = (token) => {
  if (token)
    sessionStorage.setItem('authToken', token);  // Save the token to sessionStorage
};

/**
 * getAuthenticatedUser - Retrieves the authentication token from sessionStorage.
 * 
 * @returns {string|null} - Returns the JWT token if available, otherwise `null`.
 */
export const getAuthenticatedUser = () => {
  const token = sessionStorage.getItem('authToken');
  return token;
};

/**
 * isAuthenticated - Checks whether the user is authenticated by verifying the validity of the token.
 * 
 * @returns {boolean} - Returns `true` if the user is authenticated, otherwise `false`.
 */
export const isAuthenticated = () => {
    const token = sessionStorage.getItem('authToken');
    if (!token) return false;

    try {
        const decoded = jwtDecode(token);
        const currentTime = Date.now() / 1000; // Convert milliseconds to seconds
        return decoded.exp > currentTime;  // Check if the token is expired
    } catch (error) {
        // Handle error if decoding fails
        return false;
    }
};

/**
 * authenticatedUserDetails - Retrieves the authenticated user's details from the token.
 * 
 * @returns {string|null} - Returns the user ID (subject) if available, otherwise `null`.
 */
export const authenticatedUserDetails = () => {
    const token = sessionStorage.getItem('authToken');
    if (!token) {
        return null;  // Handle if the token doesn't exist
    }
    const decoded = jwtDecode(token);
    return decoded.sub;  // Return the user's ID (subject) from the decoded token
};

/**
 * logout - Logs the user out by removing the authentication token from localStorage.
 */
export const logout = () => {
  sessionStorage.removeItem('authToken');
};
