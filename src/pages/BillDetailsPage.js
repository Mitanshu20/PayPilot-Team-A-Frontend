/**
 * BillDetailsPage Component
 * 
 * Author: Anshul
 * Date: 2024-09-24
 * 
 * This component displays the details of a specific bill, allowing users to 
 * edit the bill details and manage reminders associated with the bill. 
 * It utilizes React hooks for state management and lifecycle methods.
 * 
 * Features:
 * - Fetches bill details from the backend.
 * - Allows editing of bill information.
 * - Manages reminders using a sidebar component.
 * - Provides a loading state and error handling for operations.
 */

import React, { useState, useEffect } from 'react'; // Import React and hooks
import { Container, Button, Card, Form, Alert, Modal } from 'react-bootstrap'; // Import components from react-bootstrap
import { useNavigate, useParams } from 'react-router-dom'; // Import hooks for routing
import ReminderSidebar from './ReminderSidebar'; // Import your sidebar component
import { addBill, updateBill, deleteBill, getBillById, getAllBillsForUser } from '../service/BillService'; // Import service functions
import './BillDetailsPage.css'; // Import CSS for the component
import NavBar from "../components/NavBar"; // Import navigation bar component
import Footer from "../components/index/Footer"; // Import footer component

function BillDetailsPage() {
    const { id } = useParams(); // Get the bill ID from URL params
    const navigate = useNavigate(); // Initialize navigation
    const [billDetails, setBillDetails] = useState(null); // State to hold bill details
    const [editable, setEditable] = useState(false); // Tracks whether the form is editable
    const [formData, setFormData] = useState({}); // Holds form data
    const [error, setError] = useState(''); // State for error messages
    const [isLoading, setIsLoading] = useState(false); // State for loading status
    const [showSidebar, setShowSidebar] = useState(false); // Tracks sidebar visibility
    const [showModal, setShowModal] = useState(false); // Tracks modal visibility
    const [pendingDeleteId, setPendingDeleteId] = useState(null); // State for pending deletion ID

    useEffect(() => {
        // Fetch bill details from backend using service function
        const fetchBillDetails = async () => {
            try {
                const data = await getBillById(id); // Get bill data by ID
                setBillDetails(data); // Set the fetched bill details in state
                setFormData(data); // Pre-fill form with bill details
            } catch (error) {
                console.error("Error fetching bill details:", error); // Log error
                setError('Failed to fetch bill details.'); // Set error message for user
            }
        };

        fetchBillDetails(); // Call the function to fetch bill details
    }, [id]); // Dependency array includes id to refetch if it changes

    // Function to toggle edit mode
    const handleEditClick = () => {
        setEditable(!editable); // Toggle editable state
    };

    // Function to handle form input changes
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target; // Destructure input event
        setFormData({
            ...formData, // Retain existing form data
            [name]: type === 'checkbox' ? checked : value, // Update state based on input type
        });
    };

    // Function to handle reminder submission
    const handleReminderSubmit = async (reminderData) => {
        // Ensure reminderData includes bill information
        const reminderObject = {
            ...reminderData,
            bill: formData // Include the current bill details
        };

        try {
            console.log('Reminder Data:', reminderObject); // Log reminder data for debugging
            // Handle reminder settings submission here
            // Assuming a POST request for creating a new reminder
            await fetch('http://localhost:8085/reminders/add', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json', // Set content type for JSON
                },
                body: JSON.stringify(reminderObject), // Convert object to JSON
            });

            // Close sidebar after submission
            setShowSidebar(false);
        } catch (error) {
            console.error('Error adding reminder:', error); // Log error
            setError('Failed to add reminder.'); // Set error message for user
        }
    };

    // Close the modal without deletion
    const handleCloseModal = () => {
        setShowModal(false); // Set modal visibility to false
        // setPendingDeleteId(null);
    };

    // Function to handle form submission for updating bill
    const handleSubmit = async (e) => {
        e.preventDefault(); // Prevent default form submission
        setIsLoading(true); // Set loading state
        setError(''); // Reset error state

        try {
            const updatedFormData = { ...formData, billId: id }; // Add billId to formData

            const updatedBill = await updateBill(id, updatedFormData); // Update bill data
            setBillDetails(updatedBill); // Update state with the new bill details
            setEditable(false); // Exit edit mode
            navigate(`/bill-details/${updatedBill.billId}`, { replace: true }); // Redirect to the updated bill details page
        } catch (error) {
            console.error("Error updating bill:", error); // Log error
            setError('Failed to update bill. Please try again.'); // Set error message for user
        } finally {
            setIsLoading(false); // Reset loading state
        }
    };

    // Function to manage reminders
    const handleManageReminders = () => {
        setShowSidebar(true); // Show the sidebar
    };

    // Render loading message if bill details are not available
    if (!billDetails) {
        return <p>No bill details available</p>;
    }

    // Render the component UI
    return (
        <div>
            <NavBar /> {/* Render navigation bar */}
                <Container fluid
                style={{
                backgroundColor: '#E5D9F2', // Background color of the container
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
                minHeight: 'calc(100vh - 55px)', // Adjust for header and footer height
                paddingTop: '100px', // Add space for fixed header
                }}>
                    <h1 className="text-center mb-4">Bill Details</h1>
                    {/* Render editable form or display details based on editable state */}
                    {editable ? (
                        <Form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
                            {/* Edit Form */}
                            <Form.Group controlId="billName" className="mb-2">
                                <Form.Label>Bill Name</Form.Label>
                                <Form.Control
                                    type="text"
                                    name="billName"
                                    value={formData.billName || ''} // Display current bill name
                                    onChange={handleChange} // Handle input change
                                    required // Mark as required
                                />
                            </Form.Group>
                            <Form.Group controlId="billCategory" className="mb-2">
                                <Form.Label>Category</Form.Label>
                                <Form.Control
                                    as="select"
                                    name="billCategory"
                                    value={formData.billCategory || ''} // Display current category
                                    onChange={handleChange} // Handle input change
                                    required // Mark as required
                                >
                                    <option>Debt Payments</option>
                                    <option>House Rent</option>
                                    <option>Groceries</option>
                                    <option>Internet Charges</option>
                                    <option>Retirement Charges</option>
                                    <option>Cell phone charges</option>
                                </Form.Control>
                            </Form.Group>
                            <Form.Group controlId="dueDate" className="mb-2">
                                <Form.Label>Due Date</Form.Label>
                                <Form.Control
                                    type="date"
                                    name="dueDate"
                                    value={formData.dueDate || ''} // Display current due date
                                    onChange={handleChange} // Handle input change
                                    required // Mark as required
                                />
                            </Form.Group>
                            <Form.Group controlId="amount" className="mb-2">
                                <Form.Label>Amount</Form.Label>
                                <Form.Control
                                    type="number"
                                    name="amount"
                                    value={formData.amount || ''} // Display current amount
                                    onChange={handleChange} // Handle input change
                                    min="0" // Minimum value
                                    step="0.01" // Step value for decimal
                                    required // Mark as required
                                />
                            </Form.Group>
                            <Form.Group controlId="reminderFrequency" className="mb-2">
                                <Form.Label>Reminder Frequency</Form.Label>
                                <Form.Control
                                    as="select"
                                    name="reminderFrequency"
                                    value={formData.reminderFrequency || ''} // Display current reminder frequency
                                    onChange={handleChange} // Handle input change
                                    required // Mark as required
                                >
                                    <option>Daily</option>
                                    <option>Weekly</option>
                                    <option>Monthly</option>
                                </Form.Control>
                            </Form.Group>
                            <Form.Group controlId="notes" className="mb-2">
                                <Form.Label>Notes</Form.Label>
                                <Form.Control
                                    as="textarea"
                                    name="notes"
                                    value={formData.notes || ''} // Display current notes
                                    onChange={handleChange} // Handle input change
                                    rows={3} // Number of rows for textarea
                                />
                            </Form.Group>
                            <Form.Group controlId="isRecurring" className="mb-2">
                                <Form.Check
                                    type="checkbox"
                                    name="isRecurring"
                                    label="Recurring" // Label for checkbox
                                    checked={formData.isRecurring || false} // Display checked status
                                    onChange={handleChange} // Handle input change
                                />
                            </Form.Group>
                            <Form.Group controlId="paymentStatus" className="mb-4">
                                <Form.Label>Payment Status</Form.Label>
                                <Form.Control
                                    as="select"
                                    name="paymentStatus"
                                    value={formData.paymentStatus || ''} // Display current payment status
                                    onChange={handleChange} // Handle input change
                                    required // Mark as required
                                >
                                    <option>Paid</option>
                                    <option>Unpaid</option>
                                </Form.Control>
                            </Form.Group>
                            {error && <Alert variant="danger">{error}</Alert>} {/* Display error message if exists */}
                            <Button type="submit" variant="primary" disabled={isLoading} className="mb-3">
                                {isLoading ? 'Saving...' : 'Save Changes'} {/* Change button text based on loading state */}
                            </Button>
                        </Form>
                    ) : (
                        <>
                            <Card className="bill-details-card">
                                <Card.Body>
                                    {/* Display bill details */}
                                    <p><strong>Bill Name:</strong> {billDetails.billName}</p>
                                    <p><strong>Category:</strong> {billDetails.billCategory}</p>
                                    <p><strong>Due Date:</strong> {new Date(billDetails.dueDate).toLocaleDateString()}</p>
                                    <p><strong>Amount:</strong> ₹ {billDetails.amount}</p>
                                    <p><strong>Reminder Frequency:</strong> {billDetails.reminderFrequency}</p>
                                    <p><strong>Notes:</strong> {billDetails.notes}</p>
                                    <p><strong>Recurring:</strong> {billDetails.isRecurring ? 'Yes' : 'No'}</p>
                                    <p><strong>Payment Status:</strong> {billDetails.paymentStatus}</p>
                                    <Button onClick={handleEditClick} variant="secondary">
                                        {editable ? 'Cancel' : 'Edit'} {/* Toggle button text based on editable state */}
                                    </Button>
                                    <Button onClick={handleManageReminders} variant="primary" className="ms-2">
                                        Manage Your Reminders {/* Button to manage reminders */}
                                    </Button>
                                </Card.Body>
                            </Card>
                        </>
                    )}

                    {showSidebar && (
                        <ReminderSidebar
                            formData={formData} // Pass form data to sidebar
                            billDetails={billDetails} // Pass the billDetails to be used in the reminder
                            onClose={() => setShowSidebar(false)} // Close sidebar callback
                        />
                    )}
                </Container>
            <Footer/> {/* Render footer */}
        </div>
    );
}

export default BillDetailsPage; // Export the component for use in other parts of the application
