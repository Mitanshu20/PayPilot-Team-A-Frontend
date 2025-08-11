/**
 * @file PaymentScreen.js
 * @description This component provides a UI for making payments. 
 * Users can input their card details such as card number, expiry date, 
 * CVV, and submit the form to simulate a payment process.
 * 
 * @author Anshul
 * @date September 2024
 * 
 * @component
 * This component uses the React useState hook to manage form inputs and 
 * handle the submission process. The Bootstrap library is used for styling.
 * The amount field is set to a fixed value (500) and is not editable.
 * Upon successful form submission, a success message is displayed.
 */

import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';

function PaymentScreen() {
  // State to manage payment details: card number, expiry date, CVV, and amount
  const [paymentDetails, setPaymentDetails] = useState({
    cardNumber: '',
    expiryDate: '',
    cvv: '',
    amount: 500,
  });

  // State to track if the payment was successful
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  /**
   * @function handleChange
   * @description Updates the paymentDetails state when the user types in the form fields.
   * @param {Object} e - The event object from input changes.
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setPaymentDetails({
      ...paymentDetails,
      [name]: value, // Dynamically updates the state for the corresponding input field
    });
  };

  /**
   * @function handleSubmit
   * @description Simulates payment submission and sets payment success status.
   * @param {Object} e - The event object from form submission.
   */
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents page refresh on form submission
    setPaymentSuccess(true); // Sets the paymentSuccess state to true to display success message
  };

  return (
    <Container>
      {/* Header */}
      <h2>Make Payment</h2>
      
      {/* Success alert displayed after successful form submission */}
      {paymentSuccess && (
        <Alert variant="success" className="my-4">
          Payment Successful! Thank you.
        </Alert>
      )}
      
      {/* Payment form */}
      <Form onSubmit={handleSubmit}>
        {/* Card number input field */}
        <Form.Group controlId="cardNumber">
          <Form.Label>Card Number</Form.Label>
          <Form.Control
            type="text"
            name="cardNumber"
            value={paymentDetails.cardNumber}
            onChange={handleChange}
            placeholder="Enter your card number"
            required
          />
        </Form.Group>

        {/* Expiry date input field */}
        <Form.Group controlId="expiryDate">
          <Form.Label>Expiry Date</Form.Label>
          <Form.Control
            type="text"
            name="expiryDate"
            value={paymentDetails.expiryDate}
            onChange={handleChange}
            placeholder="MM/YY"
            required
          />
        </Form.Group>

        {/* CVV input field */}
        <Form.Group controlId="cvv">
          <Form.Label>CVV</Form.Label>
          <Form.Control
            type="password"
            name="cvv"
            value={paymentDetails.cvv}
            onChange={handleChange}
            placeholder="Enter CVV"
            required
          />
        </Form.Group>

        {/* Amount field (pre-filled and disabled) */}
        <Form.Group controlId="amount">
          <Form.Label>Amount</Form.Label>
          <Form.Control
            type="number"
            name="amount"
            value={paymentDetails.amount}
            disabled
          />
        </Form.Group>

        {/* Submit button */}
        <Button variant="primary" type="submit">
          Confirm Payment
        </Button>
      </Form>
    </Container>
  );
}

export default PaymentScreen;
