/**
 * ProfileComponent: A React functional component that allows users to view and edit their profile details.
 * 
 * Features:
 * 1. Displays user profile details fetched from the backend.
 * 2. Allows users to toggle between view and edit modes.
 * 3. Validates and updates the user's profile details.
 * 
 * External Dependencies:
 * - React-Bootstrap components (Form, Button, Row, Col) for UI
 * 
 * Author: Harish A, Akshara
 * Date Created: 11-09-2024
 */

import React, { useEffect, useState } from 'react';
import { getUserInfo, updateUserInfo, validateEditProfileData } from '../../service/userService'; // Importing necessary service methods
import { authenticatedUserDetails } from '../../service/auth'; // Auth service to get authenticated user details
import { Form, Button, Row, Col, Alert, Container } from 'react-bootstrap'; // UI components from react-bootstrap

/**
 * ProfileComponent: Allows users to view and edit profile details with validation.
 */
const ProfileComponent = () => {
    const [userData, setUserData] = useState({}); // State to store user profile data
    const [isEditing, setIsEditing] = useState(false); // State to toggle edit mode
    const [initialUserData, setInitialUserData] = useState({}); // State to store initial user data for comparison
    const [editSuccessMsg, setEditSuccessMsg] = useState(''); // State for success message after profile update
    const [msgOpacity, setMsgOpacity] = useState(1); // State for controlling success message opacity
    const [errorMsg, setErrorMsg] = useState(''); // State for error message in case of validation errors

    /**
     * handleChange: Updates the userData state on form input change.
     * 
     * @param {Object} e - The event object representing the input change event
     */
    const handleChange = (e) => {
        const { name, value } = e.target; // Extracting name and value from the input event

        let transformedValue = value;

        // Transform specific fields to uppercase
        if (name === 'panDetails' || name === 'ifscCode' || name === 'bankingPartner' || name === 'email') {
            transformedValue = value.toUpperCase();
        }

        // Update userData state with the transformed value
        setUserData({
            ...userData,
            [name]: transformedValue,
        });
    };

    /**
     * handleEditToggle: Toggles between edit and view mode.
     */
    const handleEditToggle = () => {
        setIsEditing(!isEditing); // Toggle the isEditing state
    };

    /**
     * handleSaveToggle: Validates the user data and updates the profile if validation passes.
     * 
     * @returns {void} 
     */
    const handleSaveToggle = async () => {
        setErrorMsg(''); // Reset error message

        // Validate user data before updating
        const validationError = validateEditProfileData(userData);
        if (initialUserData === userData) {
            setIsEditing(!isEditing); // If no changes, exit edit mode
            return;
        }
        if (validationError) {
            setErrorMsg(validationError); // Display validation error message
            return;
        }

        // Call the updateUserInfo service to update profile
        const response = await updateUserInfo(userData);
        if (response) {
            setInitialUserData(userData); // Update initial data after successful save
            setIsEditing(!isEditing); // Exit edit mode
            setEditSuccessMsg('Your Profile has been updated successfully!'); // Set success message
            setMsgOpacity(1); // Reset message opacity
        }
    };

    /**
     * useEffect hook: Controls the timing and visibility of the success message.
     */
    useEffect(() => {
        if (editSuccessMsg) {
            const timer = setTimeout(() => {
                setMsgOpacity(0); // Gradually hide the message
                setTimeout(() => {
                    setEditSuccessMsg(''); // Remove the message completely after delay
                }, 500);
            }, 3000);
            return () => clearTimeout(timer); // Cleanup timer on component unmount or re-render
        }
    }, [editSuccessMsg]);

    /**
     * useEffect hook: Fetches the user data from the backend on component mount.
     */
    useEffect(() => {
        const fetchUserData = async () => {
            try {
                // Fetch authenticated user's details
                const response = await getUserInfo(authenticatedUserDetails());

                // Set the user data and initial data states with the response data
                setUserData({
                    userId: response.user.userId,
                    email: response.user.email,
                    panDetails: response.user.panDetails,
                    bankAccountNumber: response.user.bankAccountNumber,
                    ifscCode: response.user.ifscCode,
                    bankingPartner: response.user.bankingPartner,
                });
                setInitialUserData({
                    userId: response.user.userId,
                    email: response.user.email,
                    panDetails: response.user.panDetails,
                    bankAccountNumber: response.user.bankAccountNumber,
                    ifscCode: response.user.ifscCode,
                    bankingPartner: response.user.bankingPartner,
                });
            } catch (error) {
                console.error("Error fetching user data:", error); // Log error if fetching fails
            }
        };

        fetchUserData(); // Call the fetch function on component mount
    }, []); // Empty dependency array ensures this useEffect runs only once


    return (
        <Container className='d-flex justify-content-center align-items-center'
            fluid
            style={{
				backgroundColor: '#E5D9F2',
				backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
				minHeight: "calc(100vh - 100px)"
		}}
        >
            <div className='card border-secondary p-4 m-5 rounded-lg text-primary w-50'
                style={{
                    backgroundColor: '#A991D4',
                    // backgroundImage: 'linear-gradient(to bottom, #A991D4, #D0C5E7)',
                    backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.5), rgba(255, 255, 255, 0.5))',
                    boxShadow: '0 10px 10px rgba(0.2,0.2,0.5,0.5)',
                    borderRadius: '15px',
                    padding: '20px'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 15px 30px rgba(0, 0, 0, 0.3)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 10px 15px rgba(0, 0, 0, 0.2)'}

            >
                <h4 className="text-left mb-4" style={{ fontSize: '1.4rem', fontWeight: 'bold' }}>Profile</h4>

                {editSuccessMsg && (
                    <Alert variant="success"
                        style={{
                            opacity: msgOpacity, // Apply opacity to the message
                            transition: 'opacity 0.5s ease-in-out', // Smooth fade-out effect
                        }}
                    >

                        <p>
                            {editSuccessMsg}
                        </p>
                    </Alert>
                )}

                {errorMsg && (
                    <Alert variant='danger'>
                        <p>{errorMsg}</p>
                    </Alert>
                )}

                {isEditing ? (
                    <Form>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicUserID">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>User ID:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your user ID"
                                    name="userId"
                                    value={userData.userId || ''}
                                    readOnly
                                    className="p-2" // Padding for form inputs
                                    style={{
                                        borderRadius: '10px',
                                        padding: '10px',
                                        backgroundColor: '#f5f5f5', // Light grey background to indicate non-editable
                                        border: '1px solid #dcdcdc', // Light border to show it's read-only
                                        cursor: 'not-allowed', // Cursor change to indicate non-editable
                                    }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'} // Optional: Show focus border for accessibility
                                    onBlur={(e) => e.target.style.border = '1px solid #dcdcdc'} // Reset border on blur
                                />
                            </Col>

                        </Form.Group>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicEmail">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>Email:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="email"
                                    placeholder="Enter your email"
                                    name="email"
                                    value={userData.email || ''}
                                    required
                                    onChange={handleChange}
                                    className="p-2" // Padding for form inputs
                                    style={{ borderRadius: '10px', padding: '10px', fontWeight: userData.email !== initialUserData.email ? 'bold' : 'normal' }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'}
                                    onBlur={(e) => e.target.style.border = '2px solid transparent'}
                                />
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicPanDetails">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>PAN Details:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your PAN details"
                                    name="panDetails"
                                    value={userData.panDetails || ''}
                                    onChange={handleChange}
                                    className="p-2" // Padding for form inputs
                                    style={{ borderRadius: '10px', padding: '10px', fontWeight: userData.panDetails !== initialUserData.panDetails ? 'bold' : 'normal' }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'}
                                    onBlur={(e) => e.target.style.border = '2px solid transparent'}
                                />
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicBankAccountNumber">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>Bank Account Number:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your bank account number"
                                    name="bankAccountNumber"
                                    value={userData.bankAccountNumber || ''}
                                    onChange={handleChange}
                                    className="p-2" // Padding for form inputs
                                    style={{ borderRadius: '10px', padding: '10px', fontWeight: userData.bankAccountNumber !== initialUserData.bankAccountNumber ? 'bold' : 'normal' }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'}
                                    onBlur={(e) => e.target.style.border = '2px solid transparent'}
                                />
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicIfscCode">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>IFSC Code:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your IFSC code"
                                    name="ifscCode"
                                    value={userData.ifscCode || ''}
                                    onChange={handleChange}
                                    className="p-2" // Padding for form inputs
                                    style={{ borderRadius: '10px', padding: '10px', fontWeight: userData.ifscCode !== initialUserData.ifscCode ? 'bold' : 'normal' }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'}
                                    onBlur={(e) => e.target.style.border = '2px solid transparent'}
                                />
                            </Col>
                        </Form.Group>
                        <Form.Group as={Row} className="mb-3" controlId="formBasicBankingPartner">
                            <Form.Label column sm={4} className="py-2" style={{ fontWeight: 'bold' }}>Banking Partner:</Form.Label>
                            <Col sm={8}>
                                <Form.Control
                                    type="text"
                                    placeholder="Enter your banking partner"
                                    name="bankingPartner"
                                    value={userData.bankingPartner || ''}
                                    onChange={handleChange}
                                    className="p-2" // Padding for form inputs
                                    style={{ borderRadius: '10px', padding: '10px', fontWeight: userData.bankingPartner !== initialUserData.bankingPartner ? 'bold' : 'normal' }}
                                    onFocus={(e) => e.target.style.border = '2px solid #6C63FF'}
                                    onBlur={(e) => e.target.style.border = '2px solid transparent'}
                                />
                            </Col>
                        </Form.Group>
                        <Button variant="primary" onClick={handleSaveToggle}
                            style={{
                                width: '80px',
                                backgroundColor: '#6C63FF',
                                borderRadius: '10px',
                                border: 'none',
                                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                                transition: 'background-color 0.9s ease-in-out'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#5846CC'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#6C63FF'}>
                            Save
                        </Button>
                    </Form>
                ) : (
                    <div>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>User ID:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.userId || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>Email:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.email || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>PAN Details:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.panDetails || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>Bank Account Number:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.bankAccountNumber || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>IFSC Code:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.ifscCode || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Row className="mb-3 align-items-center">
                            <Col sm={4} className="fw-bold py-2" style={{ fontWeight: 'bold' }}>Banking Partner:</Col>
                            <Col sm={8} className="text-end">
                                <div className="p-2" style={{ padding: '0.375rem 0.75rem' }}>
                                    {userData.bankingPartner || 'N/A'}
                                </div>
                            </Col>
                        </Row>
                        <Button variant="primary" onClick={handleEditToggle}
                            style={{
                                width: '80px',
                                borderRadius: '10px',
                                border: 'none',
                                boxShadow: '0 4px 10px rgba(0, 0, 0, 0.2)',
                                transition: 'background-color 0.9s ease-in-out'
                            }}
                            onMouseEnter={(e) => e.target.style.backgroundColor = '#5846CC'}
                            onMouseLeave={(e) => e.target.style.backgroundColor = '#593196'}>
                            Edit
                        </Button>
                    </div>
                )}
            </div>

        </Container>

    );
};

export default ProfileComponent;
