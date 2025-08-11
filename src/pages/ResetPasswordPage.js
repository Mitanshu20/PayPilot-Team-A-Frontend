/**
 * ResetPasswordPage - Page component for handling the password reset process.
 *
 * Author: Ansh
 * Date Created: 06-09-2024
 *
 * This page renders the password reset flow by including the `ResetPasswordComponent`.
 * It displays the application name ('PayPilot') and renders the form for the user to
 * enter and confirm their new password.
 *
 * The `ResetPasswordComponent` handles the actual logic for submitting the new password
 * and updating it in the backend after OTP verification.
 */

import React from 'react';
import ResetPasswordComponent from '../components/login/ResetPasswordComponent';
import NavBarIndex from '../components/index/NavBarIndex';
import Footer from '../components/index/Footer';

/**
 * ResetPasswordPage - The container for the password reset flow.
 *
 * This page displays the title 'PayPilot' and the `ResetPasswordComponent`, which handles
 * the entire password reset process. It wraps the password reset form in some simple layout styling.
 */
const ResetPasswordPage = () => {
	return (
		<div style={{height:"100vh"}}>
			{/* Application title */}
			{/* <h1 className="mx-5 my-5">PayPilot</h1> */}
			<NavBarIndex/>
			{/* Password reset form component */}
			<div className='py-4'/>
			<ResetPasswordComponent />
			<Footer/>
		</div>
	);
};

export default ResetPasswordPage;
