/**
 * LoginComponent - Component for handling user login and OTP verification.
 *
 * Author: Akshara, Ansh, Harish A
 * Date Created: 05-09-2024
 *
 * This component renders a login form, manages form state, handles validation,
 * and processes user authentication and OTP verification with API validation.
 * It also includes ReCAPTCHA verification for human checks.
 */

import React, { useEffect, useState } from 'react';
import { Alert, Button, Container, Form, InputGroup } from 'react-bootstrap';
import ReCAPTCHA from 'react-google-recaptcha';
import { useDispatch, useSelector } from 'react-redux';
import { validateLogin, OtpValidation, GenerateOtp } from '../../service/LoginService';
import { Link, useNavigate } from 'react-router-dom';
import { resetUserCreated } from '../../features/user/newUserSlice';
import { resetPasswordUpdated } from '../../features/user/resetPasswordUserSlice';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

/**
 * LoginComponent - Component for handling user login and OTP verification.
 *
 * This component renders a login form, manages form state, handles validation,
 * and processes user authentication with ReCAPTCHA and OTP validation.
 */
const LoginComponent = () => {
	const navigate = useNavigate();
	const dispatch = useDispatch();

	// Load the ReCAPTCHA site key from environment variables
	const CAPTCHA_KEY = process.env.REACT_APP_CAPTCHA_KEY;

	// Selectors for Redux states
	const newUserCreated = useSelector((state) => state.newUser);
	const isPasswordUpdated = useSelector((state) => state.updatedUser.isPasswordUpdated);

	/**
	 * Effect to handle the new user success message, and reset the message after 10 seconds.
	 */
	useEffect(() => {
		if (newUserCreated) {
			const timer = setTimeout(() => {
				setMsgOpacity(0);
				setTimeout(() => {
					dispatch(resetUserCreated());
				}, 500)
			}, 3000);
			return () => clearTimeout(timer);
		}
	}, [newUserCreated, dispatch]);

	/**
	 * Effect to handle the password update success message, and reset the message after 10 seconds.
	 */
	useEffect(() => {
		if (isPasswordUpdated) {
			const timer = setTimeout(() => {
				setMsgOpacity(0);
				setTimeout(() => {
					dispatch(resetPasswordUpdated());
				}, 500)
			}, 3000);
			return () => clearTimeout(timer);
		}
	}, [isPasswordUpdated, dispatch]);

	// Form input states
	const [userId, setUserId] = useState(''); // User ID or email
	const [password, setPassword] = useState(''); // User password
	const [captchaVerified, setCaptchaVerified] = useState(false); // ReCAPTCHA verification status
	const [otp, setOtp] = useState(''); // One-time password (OTP)
	const [isOtpRequired, setIsOtpRequired] = useState(false); // Flag to determine if OTP is required
	const [credentialsVerified, setCredentialsVerified] = useState(false); // Flag for credential verification status
	const [showPassword, setShowPassword] = useState(false);

	const [message, setMessage] = useState(''); // Message for success or error display
	const [errors, setErrors] = useState({}); // Error messages for form validation
	const [msgOpacity, setMsgOpacity] = useState(1);
	const [userDetails, setUserDetails] = useState({
		userId: '',
		email: '',
		password: '',
		panDetails: '',
		bankAccountNumber: '',
		ifscCode: '',
		bankingPartner: '',
	});

	/**
	 * handleCaptchaChange - Callback function for ReCAPTCHA verification.
	 *
	 * @param {string} value - The ReCAPTCHA token value.
	 */
	const handleCaptchaChange = (value) => {
		if (value) {
			setCaptchaVerified(true); // Set ReCAPTCHA as verified
		}
	};

	/**
	 * handleNext - Handles form submission for user validation and OTP generation.
	 *
	 * @param {Object} e - The event object from form submission.
	 */
	const handleNext = async (e) => {
		e.preventDefault();
		setMessage('');

		// Validate the user credentials
		const validationResponse = await validateLogin({ userId, password });
		if (validationResponse && validationResponse.error && Object.keys(validationResponse.error).length > 0) {
			setErrors(validationResponse.error);
			setMessage(validationResponse.error.credentials || validationResponse.error.general);
		} else {
			setMessage('Credentials are validated. Generating OTP...');
			// Set user details from validation response
			setUserDetails({
				userId: validationResponse.user.userId,
				email: validationResponse.user.email,
				password: password,
				panDetails: validationResponse.user.panDetails,
				bankAccountNumber: validationResponse.user.bankAccountNumber,
				ifscCode: validationResponse.user.ifscCode,
				bankingPartner: validationResponse.user.bankingPartner,
			});
			setCredentialsVerified(true);

			// Generate OTP and update the state
			try {
				await GenerateOtp(validationResponse.user);
				setMessage('OTP sent to registered email.');
				setIsOtpRequired(true);
			} catch (error) {
				setMessage('Error sending OTP: ' + error.message);
			}
		}
	};

	/**
	 * handleSubmit - Handles form submission for OTP verification and login completion.
	 *
	 * @param {Object} e - The event object from form submission.
	 */
	const handleSubmit = async (e) => {
		e.preventDefault();
		setMessage('');

		// Ensure OTP is entered before submission
		if (isOtpRequired && otp === '') {
			setMessage('Please enter the OTP sent to your email or phone.');
			return;
		}

		// Validate the OTP
		const otpErrors = await OtpValidation({ user: userDetails, otp });
		if (Object.keys(otpErrors).length > 0) {
			setErrors(otpErrors);
			setMessage(otpErrors.general || 'OTP verification failed.');
		} else {
			setMessage('Login Successful');
			navigate('/home');
		}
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
				className="card border-secondary p-4 rounded-lg text-primary w-50 mt-5"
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
				<h4 className="text-left">Login Now!</h4>

				{/* Success messages for new user creation or password update */}
				{newUserCreated && (
					<Alert variant='success' style={{
						opacity: msgOpacity, // Apply opacity to the message
						transition: 'opacity 0.5s ease-in-out', // Smooth fade-out effect
					}} >
						<p>User created successfully, login to continue!</p>
					</Alert>
				)}
				{isPasswordUpdated && (
					<Alert variant='success' style={{
						opacity: msgOpacity, // Apply opacity to the message
						transition: 'opacity 0.5s ease-in-out', // Smooth fade-out effect
					}}>
						<p>Password updated successfully, login to continue!</p>
					</Alert>
				)}

				{/* Login form */}
				<Form onSubmit={handleSubmit}>
					{/* User ID input field */}
					<Form.Group className="mb-3" controlId="formBasicUserID">
						<Form.Label>User ID</Form.Label>
						<Form.Control type="text" placeholder="Enter your user ID or email" name="userId" value={userId} required onChange={(e) => setUserId(e.target.value)} />
						{errors.userId && <span className="error text-danger">{errors.userId}</span>}
					</Form.Group>

					{/* Password input field */}
					<Form.Group className="mb-3" controlId="formBasicPassword">
						<Form.Label>Password</Form.Label>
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
						{errors.password && <span className="error text-danger">{errors.password}</span>}
					</Form.Group>

					{/* ReCAPTCHA component */}
					<div className="mb-3">
						<ReCAPTCHA sitekey={CAPTCHA_KEY} onChange={handleCaptchaChange} />
					</div>

					{/* Next button for credential verification */}
					{!credentialsVerified && (
						<Button variant="primary" onClick={handleNext} disabled={!captchaVerified}>
							Next
						</Button>
					)}

					{/* Display success or error messages */}
					{message && <p className="text-info">{message}</p>}

					{/* OTP input field */}
					{isOtpRequired && (
						<Form.Group className="mb-3" controlId="formBasicOtp">
							<Form.Label>Enter OTP</Form.Label>
							<Form.Control type="number" placeholder="Enter your OTP" name="otp" value={otp} required onChange={(e) => setOtp(e.target.value)} />
						</Form.Group>
					)}

					{/* Submit button for OTP verification */}
					{credentialsVerified && (
						<Button variant="primary" type="submit" disabled={!isOtpRequired}>
							Login
						</Button>
					)}

					{/* Links to Forgot Password and Sign Up pages */}
					<p className="mt-3 text-center">
						If you forgot the password, click on{' '}
						<Link to="/forgot-password" className="link-primary text-info">
							Forgot Password
						</Link>
					</p>

					<p className="mt-3 text-center">
						If you want to register, click on{' '}
						<Link to="/signup" className="link-primary text-info">
							Request User Access
						</Link>
					</p>
				</Form>
			</div>
		</Container>
	);
};

export default LoginComponent;
