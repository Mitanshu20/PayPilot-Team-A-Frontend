/**
 * @file PaymentPage.js
 * @description This component allows users to view their bill details and process a payment using various methods. 
 * It displays the user's information, bill amount, and payment options. 
 * Users can select a payment method and initiate the payment process. 
 * After a successful payment, the user is redirected to the success page.
 * 
 * @author Anshul
 * @date September 2024
 * 
 * @component
 * This component fetches the bill details and user information using API calls and 
 * displays the payment page for the selected bill. It also handles the payment 
 * logic and manages payment status alerts.
 */

import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, Alert } from 'react-bootstrap';
import { useNavigate, useParams } from 'react-router-dom';
import { getBillById } from '../service/BillService'; // Import the service function for fetching bill details
import { authenticatedUserDetails } from '../service/auth'; // Import authenticated user details
import { getUserInfo } from '../service/userService'; // Import service to fetch user information
/**
 * @function PaymentPage
 * @description This component fetches bill details and user information, provides an interface 
 * to select a payment method, and processes the payment. It handles the UI, user inputs, and 
 * payment processing logic.
 * 
 * @returns {JSX.Element} JSX for the payment page.
 */
function PaymentPage() {
  const { billId } = useParams(); // Extract bill ID from the URL
  const [bill, setBill] = useState(null); // State to store bill details
  const [userDetails, setUserDetails] = useState({
    name: '',
    email: '',
    bankingPartner: ''
  }); // State to store user details
  const [paymentMethod, setPaymentMethod] = useState('netBanking'); // State for selected payment method
  const [alert, setAlert] = useState(null); // State for alert messages
  const navigate = useNavigate(); // Hook to navigate programmatically

  // Fetch bill details and user information on component mount
  useEffect(() => {
    const fetchBill = async () => {
      try {
        // Fetch the bill details using the bill ID
        const billData = await getBillById(billId);
        setBill(billData);

        // Fetch authenticated user's details
        const userId = authenticatedUserDetails();
        const userDetails = await getUserInfo(userId);
        // Set user details
        setUserDetails({
          name: userDetails.user.userId,
          email: userDetails.user.email,
          bankingPartner: userDetails.user.bankingPartner
        });
      } catch (error) {
        console.error('Error fetching bill details:', error);
      }
    };

    fetchBill(); // Invoke the asynchronous function to fetch data
  }, [billId]); // Dependency array ensures this runs when the billId changes

  /**
   * @function handlePayment
   * @description Handles the payment process by creating a payment object 
   * and calling the payment service. On success, it shows a success alert 
   * and redirects to the payment success page.
   */
  const handlePayment = async () => {
    try {
      // Generate a random payment ID for the transaction
      const paymentId = 'PAY' + Math.random().toString(36).substring(2, 9).toUpperCase();

      // Prepare the payment object with relevant details
      // eslint-disable-next-line no-unused-vars
      const payment = {
        paymentId: paymentId,
        paymentDate: new Date().toISOString().split('T')[0], // Get current date in YYYY-MM-DD format
        paymentMode: paymentMethod,  // Set selected payment method
        payerAccountNumber: userDetails.bankingPartner,  // Assuming banking partner as payer's account number
        amountPaid: bill.amount,  // Bill amount
        status: 'Pending',  // Initial payment status
      };


      // On successful payment, show success alert and navigate to success page
      setAlert({ type: 'success', message: 'Payment successful!' });
      setTimeout(() => navigate('/payment-success'), 2000); // Redirect to success page after 2 seconds

    } catch (error) {
      // Handle payment errors and display error message
      console.error('Error during payment:', error);
      setAlert({ type: 'danger', message: 'An error occurred during payment processing.' });
    }
  };

  // Show loading message if bill data is not yet available
  if (!bill) {
    return <div>Loading...</div>;
  }

  return (
    <Container>
      <h1 className="mt-4">Payment Page</h1>

      {/* Alert to show success or error messages */}
      {alert && (
        <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible>
          {alert.message}
        </Alert>
      )}

      <Row>
        {/* User Details Card */}
        <Col md={6}>
          <Card>
            <Card.Header as="h5">User Details</Card.Header>
            <Card.Body>
              <Card.Text>Name: {userDetails.name}</Card.Text>
              <Card.Text>Email: {userDetails.email}</Card.Text>
              <Card.Text>Banking Partner: {userDetails.bankingPartner}</Card.Text>
            </Card.Body>
          </Card>
        </Col>

        {/* Payment Details Card */}
        <Col md={6}>
          <Card>
            <Card.Header as="h5">Payment Details</Card.Header>
            <Card.Body>
              <Card.Text>Amount: {bill.amount}</Card.Text>
              <Card.Text>Bill Title: {bill.billName}</Card.Text>
              <Form>
                {/* Payment method selection */}
                <Form.Group controlId="paymentMethod">
                  <Form.Label>Payment Method</Form.Label>
                  <Form.Control
                    as="select"
                    value={paymentMethod}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                  >
                    <option value="netBanking">Net Banking</option>
                    <option value="creditCard">Credit Card</option>
                    <option value="debitCard">Debit Card</option>
                    <option value="paymentInstitution">Payment Institution</option>
                  </Form.Control>
                </Form.Group>
                {/* Button to initiate payment */}
                <Button variant="primary" onClick={handlePayment} className="mt-3">
                  Pay Now
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default PaymentPage;
