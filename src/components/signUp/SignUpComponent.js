/**
 * SignUpComponent - Component for handling user registration.
 * 
 * Author: Harish A
 * Date Created: 06-09-2024
 *
 * This component renders a registration form, manages form state, handles validation,
 * and processes user registration with API verification.
 */

import React, { useState } from 'react';
import { Alert, Button, Col, Container, Form, InputGroup, Row } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { validateUser, verifyUser } from '../../service/SignUpService';
import { useDispatch } from 'react-redux';
import { newUserCreated } from '../../features/user/newUserSlice';
import { FaEye, FaEyeSlash } from 'react-icons/fa';

/**
 * SignUpComponent - Component for handling user registration.
 * 
 * This component renders a registration form, manages form state, handles validation,
 * and processes user registration with API verification.
 */
const SignUpComponent = () => {
    const navigate = useNavigate();
    // State for managing form input values
    const [formData, setFormData] = useState({
        email: '',              // Email address of the user
        userId: '',             // Unique identifier for the user
        password: '',           // User's password
        confirmPassword: '',    // Confirmation of user's password
        panDetails: '',         // PAN details of the user
        bankAccountNumber: '',  // Bank account number of the user
        ifscCode: '',           // IFSC code for the bank account
        bankingPartner: '',     // Name of the banking partner
    });

    // State for controlling the visibility of password fields
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // States for holding validation and verification error messages
    const [errorValidate, setErrorValidate] = useState('');
    const [errorVerify, setErrorVerify] = useState('');

    // Hooks for navigation and dispatching Redux actions

    const dispatch = useDispatch();

    /**
     * handleChange - Updates the formData state when form fields change.
     * Applies transformations to specific fields (uppercase for certain fields, lowercase for email).
     * 
     * @param {Object} e - The event object from the form input change.
     */
    const handleChange = (e) => {
        const { name, value } = e.target;

        let transformedValue = value;

        // Transform input value to uppercase for specific fields
        if (name === 'panDetails' || name === 'ifscCode' || name === 'bankingPartner' || name === 'userId') {
            transformedValue = value.toUpperCase();
        }

        // Transform email input to lowercase
        if (name === 'email') {
            transformedValue = value.toLowerCase();
        }

        // Update formData state with the transformed value
        setFormData({
            ...formData,
            [name]: transformedValue,
        });
    };

    /**
     * submitHandler - Handles form submission including validation and user verification.
     * Prevents default form submission, validates input data, and verifies user credentials.
     * 
     * @param {Object} e - The event object from the form submission.
     */
    const submitHandler = async (e) => {
        e.preventDefault();
        setErrorValidate('');
        setErrorVerify('');

        // Validate form data
        const errorValidateMsg = validateUser(formData);

        // Set validation error if validation fails
        if (errorValidateMsg) {
            setErrorValidate(errorValidateMsg);
            return;
        }

        // Verify user credentials with the server
        const errorVerifyMsg = await verifyUser(formData);
        if (!errorVerifyMsg) {
            // Dispatch action to update the Redux store with the new user
            dispatch(newUserCreated());
            // Navigate to the login page after successful registration
            navigate("/login");
        } else {
            // Set verification error if verification fails
            setErrorVerify(errorVerifyMsg);
        }
    };

    return (
        // <div className='bg-secondary rounded-lg text-white p-3' >
        <Container className="d-flex justify-content-center align-items-center"
		fluid
			style={{
				backgroundColor: '#E5D9F2',
				backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
				minHeight: "calc(100vh - 100px)"
		}}
		>

        
        <div className='card border-secondary mx-auto p-4 rounded-lg w-75 text-primary mt-5 mb-3'
            style={{
                backgroundColor: "#A991D4", // Secondary color
                backgroundImage: "linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5))",
                boxShadow: '0 10px 10px rgba(0.2,0.2,0.5,0.5)',
                borderRadius: '15px',
                padding: '20px'
            }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.2)'}
        >
            <h4>Register Now!!</h4>
            {/* Display validation and verification error messages */}
            {errorValidate && (
                <Alert variant='danger'>
                    <p>{errorValidate}</p>
                </Alert>
            )}
            {errorVerify && (
                <Alert variant='danger'>
                    <p>{errorVerify}</p>
                </Alert>
            )}
            <Form className='mx-2 my-3' onSubmit={submitHandler}>
                <Row>
                    {/* Email input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicEmail'>
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder='Enter your mail id'
                            name='email'
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </Form.Group>
                    {/* User ID input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicUserID'>
                        <Form.Label>User Id</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder='Enter your user id'
                            name='userId'
                            value={formData.userId}
                            onChange={handleChange}
                        />
                    </Form.Group>
                </Row>
                <Row>
                    {/* Password input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicPassword'>
                        <Form.Label>Password</Form.Label>
                        <InputGroup>
                            <Form.Control
                                type={showPassword ? 'text' : 'password'}
                                placeholder='Enter your password'
                                name='password'
                                value={formData.password}
                                onChange={handleChange}
                            />
                            <InputGroup.Text
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    cursor: formData.password.trim().length === 0 ? 'not-allowed' : 'pointer',
                                    pointerEvents: formData.password.trim().length === 0 ? 'none' : 'auto',
                                    opacity: formData.password.trim().length === 0 ? 0.5 : 1,
                                }}
                            >
                                {showPassword ? <FaEyeSlash /> : <FaEye />}
                            </InputGroup.Text>
                        </InputGroup>
                    </Form.Group>
                    {/* Confirm Password input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicConfirmPassword'>
                        <Form.Label>Confirm Password</Form.Label>
                        <InputGroup>
                            <Form.Control
                                type={showConfirmPassword ? 'text' : 'password'}
                                placeholder='Confirm your password'
                                name='confirmPassword'
                                value={formData.confirmPassword}
                                onChange={handleChange}
                            />
                            <InputGroup.Text
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                style={{
                                    cursor: formData.confirmPassword.trim().length === 0 ? 'not-allowed' : 'pointer',
                                    pointerEvents: formData.confirmPassword.trim().length === 0 ? 'none' : 'auto',
                                    opacity: formData.confirmPassword.trim().length === 0 ? 0.5 : 1,
                                }}
                            >
                                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                            </InputGroup.Text>
                        </InputGroup>
                    </Form.Group>
                </Row>
                <Row>
                    {/* PAN Details input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicPanDetails'>
                        <Form.Label>Pan Details</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder='Enter your pan details'
                            name='panDetails'
                            value={formData.panDetails}
                            onChange={handleChange}
                        />
                    </Form.Group>
                    {/* Bank Account Number input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicBankAccountNumber'>
                        <Form.Label>Bank Account Number</Form.Label>
                        <Form.Control
                            type="number"
                            placeholder='Enter your bank account number'
                            name='bankAccountNumber'
                            value={formData.bankAccountNumber}
                            onChange={handleChange}
                        />
                    </Form.Group>
                </Row>
                <Row>
                    {/* IFSC Code input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicIfscCode'>
                        <Form.Label>IFSC Code</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder='Enter your IFSC Code'
                            name='ifscCode'
                            value={formData.ifscCode}
                            onChange={handleChange}
                        />
                    </Form.Group>
                    {/* Banking Partner input field */}
                    <Form.Group as={Col} className='mb-3' xs={12} md={6} controlId='formBasicBankingPartner'>
                        <Form.Label>Banking Partner</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder='Enter your Banking Partner'
                            name='bankingPartner'
                            value={formData.bankingPartner}
                            onChange={handleChange}
                        />
                    </Form.Group>
                </Row>
                {/* Submit button for form submission */}
                <Button variant='primary' type="submit">Register</Button>
                {/* Link to login page for users who already have an account */}
                <p className="mt-3 text-center">
                    If you already have an account, <Link to="/login" className='link-primary text-info'>Sign in</Link>.
                </p>
            </Form>
        </div>
        </Container>
    );
};

export default SignUpComponent;
