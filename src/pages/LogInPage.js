/**
 * LogInPage - Page component for handling the user login process.
 *
 * Author: Ansh
 * Date Created: 06-09-2024
 *
 * This page renders the login process by including the `LoginComponent`.
 * It displays the application name ('PayPilot') and then renders the login form for
 * the user to enter their credentials and initiate the login flow.
 *
 * The `LoginComponent` handles the actual logic for validating the user credentials,
 * handling OTP verification (if needed), and logging the user into the system.
 */

import React from 'react';
import LoginComponent from '../components/login/LoginComponent';
import NavBarIndex from '../components/index/NavBarIndex';
import Footer from '../components/index/Footer';

/**
 * LogInPage - The container for the user login flow.
 *
 * This page displays the title 'PayPilot' and the `LoginComponent` which handles
 * the entire login process. It wraps the login form in some simple layout styling.
 */
const LogInPage = () => {
	return (
		<div style={{height:"100vh"}}>
			{/* Application title */}
			{/* <h1 className="mx-5 my-5">PayPilot</h1> */}
			<NavBarIndex />
			{/* Login form component */}
			<div className='py-4' />
			<LoginComponent />
			<Footer/>
		</div>
	);
};

export default LogInPage;
