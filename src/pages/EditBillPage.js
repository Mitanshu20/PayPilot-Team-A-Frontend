/**
 * EditBillPage component allows the user to modify an existing bill.
 * It displays the current data of the bill in form fields and lets the user update it.
 * 
 * @author Ayush Madan
 * @date 10-09-2024
 */

import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Container, Form, Button, Alert } from 'react-bootstrap';
import { updateBill } from '../service/BillService'; // Adjust the import path as necessary
import NavBar from "../components/NavBar";
import Footer from "../components/index/Footer";

function EditBillPage() {
  const location = useLocation();
  const { bill } = location.state || {}; // Correctly destructure the state object                                                                                        

  // Initialize state hooks unconditionally
  const [billDetails, setBillDetails] = useState(bill);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // Early return if no bill data is available
  if (!bill) {
    return <div>No bill data available</div>;
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setBillDetails({
      ...billDetails,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      await updateBill(bill.billId, billDetails);
      window.history.back();      // Go back to previous webpage
    } catch (error) {
      setError('Failed to update bill. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <NavBar />
        <Container fluid
        style={{
        backgroundColor: '#E5D9F2',
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
        minHeight: 'calc(100vh - 55px)', // Adjust for header and footer height
        paddingTop: '100px', // Add space for fixed header
        }}
        >
          <h1 className="text-center mb-4">Edit Bill</h1>
          
          {showAlert && (
            <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
              Bill updated successfully!
            </Alert>
          )}

          {error && (
            <Alert variant="danger" onClose={() => setError('')} dismissible>
              {error}
            </Alert>
          )}

          <Form onSubmit={handleSubmit} 
          className="mx-auto" style={{ maxWidth: '600px' }}
          >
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
            <Form.Group controlId="isRecurring" className="mb-4">
              <Form.Check
                type="checkbox"
                name="isRecurring"
                label="Recurring?"
                checked={billDetails.isRecurring}
                onChange={handleChange}
              />
            </Form.Group>
            <Button variant="primary" type="submit" disabled={isLoading} className="mb-3">
              {isLoading ? 'Loading...' : 'Update Bill'}
            </Button>
          </Form>
        </Container>
      <Footer/>    
    </div>
  );
}


export default EditBillPage;