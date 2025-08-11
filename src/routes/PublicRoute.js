/**
 * PublicRoute - A component for protecting public routes that should only be accessed by unauthenticated users.
 *
 * Author: Harish A
 * Date Created: 06-09-2024
 *
 * This component ensures that routes meant for unauthenticated users (like login or sign-up pages)
 * are only accessible when the user is not authenticated. If the user is authenticated, they are redirected
 * to the home page or a protected route.
 *
 * The `isAuthenticated` function (imported from the `auth` service) checks whether the user is logged in.
 */

import { Navigate } from 'react-router-dom'; // Used for navigation to a different route
import { isAuthenticated } from '../service/auth'; // Function to check if the user is authenticated

/**
 * PublicRoute - A higher-order component (HOC) for protecting public routes.
 *
 * This component checks whether the user is authenticated. If they are authenticated, they are redirected
 * to the home page (`/`). If they are not authenticated, the public route (`element`) is rendered.
 *
 * @param {Object} element - The React element (route) that should be public.
 * @returns {JSX.Element} - The home page if authenticated, otherwise the public route is rendered.
 */
const PublicRoute = ({ element }) => {
	// If the user is authenticated, redirect them to the home page ('/').
	// If not, render the public route (e.g., login or signup).
	return isAuthenticated() ? <Navigate to="/home" /> : element;
};

export default PublicRoute;
