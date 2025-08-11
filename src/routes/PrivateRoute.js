/**
 * PrivateRoute - A component for protecting routes that require authentication.
 *
 * Author: Harish A
 * Date Created: 09-09-2024
 *
 * This component checks whether the user is authenticated before allowing access to certain routes.
 * If the user is authenticated, the desired route is rendered. If the user is not authenticated,
 * they are redirected to the login page.
 *
 * The `isAuthenticated` function (imported from the `auth` service) is used to determine whether
 * the user has the necessary authentication to access the route.
 */

import React from 'react';
import { Navigate } from 'react-router-dom'; // Used for navigation to a different route
import { isAuthenticated } from '../service/auth'; // Function to check if the user is authenticated

/**
 * PrivateRoute - A higher-order component (HOC) for protecting routes.
 *
 * This component checks whether the user is authenticated before rendering the specified route.
 * If the user is not authenticated, it redirects the user to the login page.
 *
 * @param {Object} element - The React element (route) that should be protected.
 * @returns {JSX.Element} - The element if authenticated, otherwise a redirect to the login page.
 */
const PrivateRoute = ({ element }) => {
	// If the user is authenticated, render the protected route.
	// Otherwise, redirect the user to the login page.
	return isAuthenticated() ? element : <Navigate to="/" />;
};

export default PrivateRoute;
