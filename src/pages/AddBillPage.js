/**
 * AddBillPage Component
 * 
 * This component renders a form for users to add a new bill. The form includes fields to input the bill's details 
 * such as name, category, due date, amount, reminder frequency, notes, and payment status. It also provides an 
 * option to mark the bill as recurring. The form validates input and calculates the progress of completion based 
 * on the number of filled fields.
 * 
 * Upon submission:
 * - The bill details are saved via an API call.
 * - If successful, the user is redirected to a page displaying the bill's details.
 * - If there is an error, an error message is shown.
 * 
 * Features:
 * - **Progress bar**: Shows how much of the form has been completed.
 * - **Loading state**: Disables the submit button and shows loading text while the form is being submitted.
 * - **Alert messages**: Displays success or error messages after submission.
 * 
 * React Concepts Used:
 * - **State Management**: React's useState hook is used to manage form input values and UI states such as progress and loading.
 * - **Side Effects**: useEffect is utilized to calculate form completion progress whenever form values change.
 * - **Navigation**: React Router's useNavigate hook is used to programmatically redirect the user after a successful form submission.
 * - **Redux**: Optionally, Redux can be used to store bill details globally through the dispatch function.
 * 
 * Author: Anshul
 * Date: 18/09/2024
 */

import React, { useState, useEffect } from 'react';
import { Container, Form, Button, Alert, ProgressBar } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setBillDetails } from '../redux/actions';
import { addBill } from '../service/BillService';
import { authenticatedUserDetails } from '../service/auth';
import NavBar from '../components/NavBar';
import Footer from "../components/index/Footer";

function AddBillPage() {
  const navigate = useNavigate(); // useNavigate for redirection after form submission
  const dispatch = useDispatch(); // useDispatch to dispatch bill details to Redux store
  
  // State to manage the form fields and their values
  const [billDetails, setBillDetailsState] = useState({
    billName: '', 
    billCategory: '', 
    dueDate: '',
    amount: '',
    reminderFrequency: '',
    notes: '',
    isRecurring: false,
    paymentStatus: '', 
  });
  
  // State to manage additional UI feedback like alerts, loading state, and progress bar
  const [showAlert, setShowAlert] = useState(false); // Controls the success alert visibility
  const [error, setError] = useState(''); // Stores any error message during form submission
  const [isLoading, setIsLoading] = useState(false); // Shows loading indicator during form submission
  const [progress, setProgress] = useState(0); // Manages progress bar completion percentage
  const [showSuccessTick, setShowSuccessTick] = useState(false); // Controls visibility of success tick

  /**
   * Calculates the form completion progress based on filled fields.
   * Updates the progress state.
   */
  const calculateProgress = () => {
    let filledFields = 0; // Counter for filled fields
    const totalFields = 6; // Number of fields we are tracking for progress

    // Increment counter for each filled field
    if (billDetails.billName) filledFields++;
    if (billDetails.billCategory) filledFields++;
    if (billDetails.dueDate) filledFields++;
    if (billDetails.amount) filledFields++;
    if (billDetails.reminderFrequency) filledFields++;
    if (billDetails.paymentStatus) filledFields++;
    // Optional: Uncomment if recurring status should count towards progress
    // if (billDetails.isRecurring !== false) filledFields++;
    
    // Update progress as a percentage of total fields
    setProgress((filledFields / totalFields) * 100);
  };

  /**
   * Effect hook to recalculate the form completion progress whenever
   * the billDetails state changes (i.e., whenever a form input is updated).
   */
  useEffect(() => {
    calculateProgress();
  }, [billDetails]); // Dependencies: runs when billDetails changes

  /**
   * Handles input field changes.
   * Dynamically updates the corresponding field in the billDetails state.
   * 
   * @param {Object} e - The event object from the input field change
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target; // Destructure name, value, type, and checked from the event target
    setBillDetailsState({
      ...billDetails,
      [name]: type === 'checkbox' ? checked : value, // For checkbox, use checked value, otherwise use input value
    });
  };

  /**
   * Handles form submission.
   * Performs validation and triggers the API call to save bill details.
   * Displays a loading indicator and manages error handling.
   * 
   * @param {Object} e - The event object from form submission
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior
    setIsLoading(true); // Set loading state to true
    setError(''); // Reset error message
    
    try {
      const userId = authenticatedUserDetails(); // Replace with actual logic to fetch authenticated user's ID
      const savedBillDetails = await addBill(billDetails, userId); // Call API to save bill details
  
      if (savedBillDetails) {
        console.log("Saved Bill Details:", savedBillDetails); // Debugging line to log saved bill details
  
        // Optionally dispatch bill details to Redux store
        dispatch(setBillDetails(savedBillDetails)); // Dispatch action to update Redux state
  
        // Navigate to BillDetailsPage with the newly created bill's ID
        navigate(`/bill-details/${savedBillDetails.billId}`); // Redirect to bill details page with bill ID
      }
    } catch (error) {
      console.error("Error while adding bill:", error); // Log error for debugging
      setError('Failed to add bill. Please try again.'); // Show error message to user
    } finally {
      setIsLoading(false); // Set loading state to false
    }
  };

  return (
    <div>
      <NavBar/> {/* Renders the navigation bar */}
      <Container 
        fluid
        style={{
          backgroundColor: '#E5D9F2', // Set background color
          backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))', // Set background gradient
          minHeight: 'calc(100vh - 55px)', // Adjust height for footer and header
          paddingTop: '100px', // Add space for a fixed header
        }}
      >
        <h1 className="text-center mb-3">Add New Bill</h1> {/* Page title */}
        
        {showAlert && (
          <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
            Bill added successfully!
          </Alert>
        )}

        {error && (
          <Alert variant="danger" onClose={() => setError('')} dismissible>
            {error}
          </Alert>
        )}

        {/* Progress Bar shows how much of the form has been filled */}
        <ProgressBar 
          now={progress} 
          label={`${Math.round(progress)}%`} 
          className="mb-4"
          style={{
            backgroundColor: '#E5D9F2',
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
            height: '15px',
            borderRadius: '10px'
          }}
        />

        {showSuccessTick && (
          <div className="success-tick">
            <div className="tick-circle">
              <div className="tick-mark"></div>
            </div>
          </div>
        )}

        {/* Form for adding a new bill */}
        <Form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
          <Form.Group controlId="billName" className="mb-2">
            <Form.Label>Bill Name</Form.Label>
            <Form.Control
              type="text"
              name="billName"
              value={billDetails.billName}
              onChange={handleChange}
              placeholder="Enter bill name"
              required
            />
          </Form.Group>
          <Form.Group controlId="billCategory" className="mb-2">
            <Form.Label>Bill Category</Form.Label>
            <Form.Control
              as="select"
              name="billCategory"
              value={billDetails.billCategory}
              onChange={handleChange}
              required
            >
              <option value="">Select category</option>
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
              value={billDetails.dueDate}
              onChange={handleChange}
              onFocus={(e) => e.target.showPicker()}
              required
            />
          </Form.Group>
          <Form.Group controlId="amount" className="mb-2">
            <Form.Label>Amount</Form.Label>
            <Form.Control
              type="number"
              name="amount"
              value={billDetails.amount}
              onChange={handleChange}
              min="0"
              step="0.01"
              required
            />
          </Form.Group>
          <Form.Group controlId="reminderFrequency" className="mb-2">
            <Form.Label>Reminder Frequency</Form.Label>
            <Form.Control
              as="select"
              name="reminderFrequency"
              value={billDetails.reminderFrequency}
              onChange={handleChange}
              required
            >
              <option value="">Select frequency</option>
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
              value={billDetails.notes}
              onChange={handleChange}
              rows={3}
            />
          </Form.Group>
          <Form.Group controlId="isRecurring" className="mb-2">
            <Form.Check
              type="checkbox"
              name="isRecurring"
              label="Is Recurring?"
              checked={billDetails.isRecurring}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group controlId="paymentStatus" className="mb-4">
            <Form.Label>Payment Status</Form.Label>
            <Form.Control
              as="select"
              name="paymentStatus"
              value={billDetails.paymentStatus}
              onChange={handleChange}
              required
            >
              <option value="">Select payment status</option>
              <option value="Paid">Paid</option>
              <option value="Unpaid">Unpaid</option>
            </Form.Control>
          </Form.Group>

          <Button variant="primary" type="submit" disabled={isLoading} className="mb-3">
            {isLoading ? 'Loading...' : 'Add Bill'} {/* Button text changes during loading */}
          </Button>
        </Form>
      </Container>
      <Footer/> {/* Renders the footer */}
    </div>
  );
}

export default AddBillPage;

