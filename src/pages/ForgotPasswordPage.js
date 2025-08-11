/**
 * ForgotPasswordPage - Page component for handling the Forgot Password flow.
 *
 * Author: Ansh
 * Date Created: 06-09-2024
 *
 * This page renders the Forgot Password process by including the `ForgotPasswordComponent`.
 * It displays the application name ('PayPilot') and then renders the form for the user to
 * enter their details and initiate the password reset flow.
 *
 * The `ForgotPasswordComponent` handles the actual logic for validating the user,
 * sending an OTP, and verifying it.
 */

import React from 'react';
import ForgotPasswordComponent from '../components/login/ForgotPasswordComponent';
import NavBarIndex from '../components/index/NavBarIndex';
import Footer from '../components/index/Footer';

/**
 * ForgotPasswordPage - The container for the Forgot Password flow.
 *
 * This page displays the title 'PayPilot' and the `ForgotPasswordComponent` which handles
 * the entire Forgot Password process. It wraps the component in some simple layout styling.
 */
const ForgotPasswordPage = () => {
	return (
		<div style={{ height: "100vh" }}>
			{/* Application title */}
			{/* <h1 className="mx-5 my-5">PayPilot</h1> */}
			<NavBarIndex />
			<div className='py-4' />
			{/* Forgot Password form component */}
			<ForgotPasswordComponent />
			<Footer />
		</div>
	);
};

export default ForgotPasswordPage;
