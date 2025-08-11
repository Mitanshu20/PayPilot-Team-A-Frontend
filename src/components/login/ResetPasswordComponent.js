/**
 * ResetPasswordComponent - Component for handling the password reset functionality.
 *
 * Author: Akshara, Ansh
 * Date Created: 06-09-2024
 *
 * This component renders a form where users can enter and confirm their new password
 * after validating their OTP in the 'Forgot Password' flow. It sends a request to
 * the backend to update the user's password upon submission. Once the password is
 * successfully updated, the user is redirected to the login page.
 *
 * This component expects to receive the 'user' object as a part of the route state
 * from the previous step (Forgot Password) and should be part of a private route
 * accessible only to validated users.
 */

import React, { useState } from 'react';
import { useLocation } from 'react-router-dom'; // To retrieve data passed through navigation
import { Alert, Button, Container, Form, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { resetPassword } from '../../service/LoginService'; // Service for resetting the password
import { useDispatch } from 'react-redux';
import { passwordUpdated } from '../../features/user/resetPasswordUserSlice';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

/**
 * ResetPasswordComponent - Component for resetting the password.
 *
 * This component renders a password reset form, verifies the new password input,
 * and updates the password in the backend. Upon successful reset, the user is redirected
 * to the login page.
 */
const ResetPasswordComponent = () => {
	// Retrieve the user object from the location state
	const location = useLocation();
	const { user } = location.state || {};

	// Form input states
	const [password, setPassword] = useState(''); // New password input state
	const [newPassword, setNewPassword] = useState(''); // Confirm new password input state
	const [message, setMessage] = useState(''); // Success or error message state
	const [showPassword, setShowPassword] = useState(false);
	const [showNewPassword, setShowNewPassword] = useState(false);

	// Hooks for navigation and dispatching Redux actions
	const dispatch = useDispatch();
	const navigate = useNavigate();

	/**
	 * handleSubmit - Handles form submission for password reset.
	 *
	 * This function verifies that both password inputs match before making an API
	 * request to update the password. Upon successful password update, it dispatches
	 * a Redux action and redirects the user to the login page.
	 *
	 * @param {Object} e - The event object from the form submission.
	 */
	const handleSubmit = async (e) => {
		e.preventDefault();

		// Check if the entered passwords match
		if (password !== newPassword) {
			setMessage('Passwords do not match'); // Show error message if passwords do not match
			return;
		}

		const passwordPattern = /^(?=.*[a-zA-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,16}$/;
		if (!passwordPattern.test(password)) {
			setMessage('Password must be 8-16 characters long and include at least one letter, one number, and one special character.');
			return;
		}

		try {
			// Call the resetPassword service to make the API request
			const response = await resetPassword(user, newPassword);

			// Checking if the API request was successful
			if (response.status === 200) {
				setMessage('Password updated successfully');
				dispatch(passwordUpdated()); // Dispatch action to update Redux state
				navigate('/login'); // Redirect to the login page
			} else {
				setMessage('Password update failed'); // Show error message for failure
			}
		} catch (error) {
			// Log and handle any errors that occur during the API request
			console.error('Error updating password', error);
			setMessage('Error updating password. Please try again later.');
		}
	};

	return (
		<Container
			className="d-flex justify-content-center align-items-center"
			fluid
			style={{
				backgroundColor: '#E5D9F2',
				backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
				minHeight: 'calc(100vh - 100px)',
			}}
		>
			<div
				className="card border-secondary p-4 rounded-lg text-primary w-50"
				style={{
					backgroundColor: '#A991D4',
					backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5))',
					boxShadow: '0 10px 10px rgba(0.2,0.2,0.5,0.5)',
					borderRadius: '15px',
					padding: '20px',
				}}
				onMouseEnter={(e) => (e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)')}
				onMouseLeave={(e) => (e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.2)')}
			>
				<h4 className="text-left">Reset Password</h4>

				{/* Success or error message */}
				{message && (
					<Alert variant="info">
						<p>{message}</p>
					</Alert>
				)}

				{/* Password reset form */}
				<Form onSubmit={handleSubmit}>
					{/* New password input field */}
					<Form.Group className="mb-3" controlId="formBasicPassword">
						<Form.Label>Enter a new Password</Form.Label>
						<InputGroup>
							<Form.Control type={showPassword ? 'text' : 'password'} placeholder="Enter your password" name="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
							<InputGroup.Text
								onClick={() => setShowPassword(!showPassword)}
								style={{
									cursor: password.trim().length === 0 ? 'not-allowed' : 'pointer',
									pointerEvents: password.trim().length === 0 ? 'none' : 'auto',
									opacity: password.trim().length === 0 ? 0.5 : 1,
								}}
							>
								{showPassword ? <FaEyeSlash /> : <FaEye />}
							</InputGroup.Text>
						</InputGroup>
					</Form.Group>

					{/* Confirm new password input field */}
					<Form.Group className="mb-3" controlId="formBasicPassword">
						<Form.Label>Re-enter the new Password</Form.Label>
						<InputGroup>
							<Form.Control type={showNewPassword ? 'text' : 'password'} placeholder="Re-enter your new password" name="newPassword" value={newPassword} required onChange={(e) => setNewPassword(e.target.value)} />
							<InputGroup.Text
								onClick={() => setShowNewPassword(!showNewPassword)}
								style={{
									cursor: password.trim().length === 0 ? 'not-allowed' : 'pointer',
									pointerEvents: password.trim().length === 0 ? 'none' : 'auto',
									opacity: password.trim().length === 0 ? 0.5 : 1,
								}}
							>
								{showNewPassword ? <FaEyeSlash /> : <FaEye />}
							</InputGroup.Text>
						</InputGroup>
					</Form.Group>

					{/* Submit button */}
					<Button variant="primary" type="submit">
						Reset Password
					</Button>
				</Form>
			</div>
		</Container>
	);
};

export default ResetPasswordComponent;
