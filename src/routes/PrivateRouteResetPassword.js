/**
 * Author: Harish A, Ansh
 * Date:  06-09-2024
 *
 * This component is used to restrict access to routes that require user validation.
 * If the user is not validated, they will be redirected to the forgot-password page.
 * If validated, the route will render the provided component (element).
 */

import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
// Define the PrivateRoute component that accepts an `element` prop
const PrivateRouteResetPassword = ({ element }) => {
	// Access the `isUserValidated` value from updatedUserSlice to check if the user is authenticated
	const isUserValidated = useSelector((state) => state.updatedUser.isUserValidated);

	// If the user is validated, render the passed element (the route's component)
	// Otherwise, redirect them to the login page using Navigate from react-router
	return isUserValidated ? element : <Navigate to="/forgot-password" replace />;
};

export default PrivateRouteResetPassword;
