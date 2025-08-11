/**
 * @file PaymentSuccessPage.js
 * @description This component displays a success message to the user after a successful payment 
 * and provides a button to navigate back to the home page.
 * 
 * @author Anshul
 * @date September 2024
 * 
 * @component
 * The component uses `react-router-dom`'s `useNavigate` hook to allow users to navigate 
 * back to the home page after they confirm the success of their payment. Bootstrap is used 
 * for styling the layout and the button.
 */

import React from 'react';
import { Container, Card, Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

/**
 * @function PaymentSuccessPage
 * @description A functional component that displays a payment success message 
 * and a button to navigate back to the homepage.
 * 
 * @returns {JSX.Element} JSX to render the payment success page.
 */
function PaymentSuccessPage() {
  // useNavigate hook allows programmatic navigation in the app
  const navigate = useNavigate();

  return (
    <Container>
      {/* Header to display the success message */}
      <h1 className="mt-4">Payment Successful</h1>

      {/* Card component to hold the success message and button */}
      <Card>
        <Card.Body>
          {/* Text to confirm successful payment */}
          <Card.Text>Your payment was successful! Thank you for your payment.</Card.Text>
          
          {/* Button to navigate back to the home page */}
          <Button variant="primary" onClick={() => navigate('/')}>
            Home
          </Button>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default PaymentSuccessPage;
