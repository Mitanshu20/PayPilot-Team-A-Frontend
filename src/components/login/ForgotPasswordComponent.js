/**
 * ForgotPasswordComponent - Component for handling the Forgot Password process.
 *
 * Author: Akshara, Ansh
 * Date Created: 06-09-2024
 *
 * This component handles the process of verifying the user's identity and sending an OTP
 * to their registered email for password reset. It validates the user's email and user ID,
 * sends the OTP upon successful validation, and verifies the OTP to allow resetting the password.
 */

import React, { useState } from 'react';
import { Alert, Button, Container, Form } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { validateUserForgotPassword, GenerateOtp, verifyOtpForgotPassword } from '../../service/LoginService';
import { useDispatch } from 'react-redux';
import { userValidated } from '../../features/user/resetPasswordUserSlice';

/**
 * ForgotPasswordComponent - Component for handling the Forgot Password process.
 *
 * This component validates the user's email and user ID, sends an OTP, and verifies the OTP
 * before allowing the user to reset their password.
 */
const ForgotPasswordComponent = () => {
	// Form input states
	const [userId, setUserId] = useState(''); // User ID input state
	const [email, setEmail] = useState(''); // Email input state
	const [otpValue, setOtp] = useState(''); // OTP input state
	const [message, setMessage] = useState(''); // Success or error message state
	const [user, setUser] = useState({}); // Validated user object state
	const [otpSent, setOtpSent] = useState(false); // Flag to check if OTP has been sent

	// Hooks for navigation and dispatching Redux actions
	const dispatch = useDispatch();
	const navigate = useNavigate();

	/**
	 * handleGenerateOtp - Handles user validation and OTP generation.
	 *
	 * @param {Object} e - The event object from form submission.
	 */
	const handleGenerateOtp = async (e) => {
		e.preventDefault();
		try {
			// Validate the user
			const validatedUser = await validateUserForgotPassword(userId, email);
			if (validatedUser && !validatedUser.error) {
				setUser(validatedUser); // Set the validated user object
				setMessage('User validated. Generating OTP...');
				await GenerateOtp(validatedUser); // Generate OTP
				setOtpSent(true); // Set OTP sent flag to true
				setMessage('OTP sent to registered email.');
			} else if (validatedUser && validatedUser.error) {
				// If validation failed with specific errors
				const errorMessages = Object.values(validatedUser.error).join('. ');
				setMessage(`Validation failed: ${errorMessages}`);
			}
			else {

				setMessage('User validation failed.');
			}
		} catch (error) {
			console.error('Error during validation:', error); // Log the error for validation failure
			setMessage('An error occurred during validation.');
		}
	};

	/**
	 * handleSubmitOtp - Handles OTP submission and verification.
	 *
	 * @param {Object} e - The event object from form submission.
	 */
	const handleSubmitOtp = async (e) => {
		e.preventDefault();
		try {
			// Verify the OTP
			const isOtpValid = await verifyOtpForgotPassword(user, otpValue);
			if (isOtpValid) {
				setMessage('OTP verification successful. You can reset your password now.');
				dispatch(userValidated()); // Dispatch action to update the Redux state (user is validated)
				// Navigate to the password reset page after OTP verification
				setTimeout(() => {
					navigate('/forgot-password/new', { state: { user } });
				}, 2000);
			} else {
				setMessage('OTP verification failed.');
			}
		} catch (error) {
			console.error('Error during OTP verification:', error); // Log the error for OTP verification failure
			setMessage('An error occurred during OTP verification.');
		}
	};

	/**
	 * handleUserIdChange - Handles changes in the User ID input field.
	 * Transforms the input to uppercase before setting the state.
	 *
	 * @param {Object} e - The event object from the input change.
	 */
	const handleUserIdChange = (e) => {
		const { name, value } = e.target;

		let transformedValue = value;

		if (name === 'userId') {
			transformedValue = value.toUpperCase(); // Convert the User ID to uppercase
		}
		setUserId(transformedValue);
	};

	return (
		<Container className="d-flex justify-content-center align-items-center"
			fluid
			style={{
				backgroundColor: '#E5D9F2',
				backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
				minHeight: "calc(100vh - 100px)"
			}}
		>
			<div
				className="card border-secondary p-4 rounded-lg text-primary w-50"
				style={{
					backgroundColor: '#A991D4',
					backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5))',
					boxShadow: '0 10px 10px rgba(0.2,0.2,0.5,0.5)',
					borderRadius: '15px',
					padding: '20px'
				}}
				onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)'}
				onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.2)'}
			>
				<h4 className="text-left">Reset your password</h4>

				{/* Success messages */}
				{message && (
					<Alert variant='info'>
						<p>{message}</p>
					</Alert>
				)}

				{/* Forgot Password form */}
				<Form onSubmit={handleSubmitOtp}>
					{/* User ID input field */}
					<Form.Group className="mb-3" controlId="formBasicUserID">
						<Form.Label>User ID</Form.Label>
						<Form.Control type="text" placeholder="Enter your user id" name="userId" value={userId} required onChange={handleUserIdChange} />
					</Form.Group>

					{/* Email input field */}
					<Form.Group className="mb-3" controlId="formBasicEmail">
						<Form.Label>Email</Form.Label>
						<Form.Control type="email" placeholder="Enter your email" name="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
					</Form.Group>

					{/* Button to generate OTP (before OTP is sent) */}
					{!otpSent && (
						<Button variant="primary" type="button" onClick={handleGenerateOtp}>
							Send OTP
						</Button>
					)}

					{/* OTP input field (after OTP is sent) */}
					{otpSent && (
						<Form.Group className="mb-3" controlId="formBasicOtp">
							<Form.Label>Enter OTP</Form.Label>
							<Form.Control type="number" placeholder="Enter your OTP" name="otp" value={otpValue} onChange={(e) => setOtp(e.target.value)} />
						</Form.Group>
					)}

					{/* Submit button for OTP verification (after OTP is sent) */}
					{otpSent && (
						<Button variant="primary" type="submit">
							Submit
						</Button>
					)}

					{/* Link to go back to login page */}
					<p className="mt-3 text-center">
						If you want to go back to login page, click{' '}
						<Link to="/login" className="link-primary text-info">
							Login
						</Link>
					</p>
				</Form>
			</div>
		</Container>
	);
};

export default ForgotPasswordComponent;
