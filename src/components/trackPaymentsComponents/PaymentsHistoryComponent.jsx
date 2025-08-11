/**
 * Component for modifying or canceling a scheduled payment.
 * 
 * Author: kalyan
 * Date: 10-09-2024
 */

/* 
  PaymentsHistoryComponent 
  - Manages and displays payment history based on selected settings.

  State Management:
  - paymentHistoryList: Holds the fetched list of payment history.
  - loading: Indicates if data is being fetched.
  - error: Captures errors during data fetch.

  Data Fetching:
  - fetchPaymentHistory is called to retrieve data based on billSettings passed via props.
  - useEffect triggers re-fetching when next or billSettings change.
*/

import React, { useState, useEffect } from 'react';
import { Table, Button, Spinner, Container, Row, Col } from 'react-bootstrap';
import { fetchPaymentHistory } from '../../service/TrackPaymentsService'; // Import the service

const PaymentsHistoryComponent = ({ onBack, billSettings, next }) => {
  const { billCategory, fromDate, toDate } = billSettings;
  const [paymentHistoryList, setPaymentHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);
  // eslint-disable-next-line no-unused-vars
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchBillsData = async () => {
      try {
        const data = await fetchPaymentHistory(billCategory, fromDate, toDate); // Use service method
        setPaymentHistoryList(data);
        setLoading(false);
      } catch (error) {
        setError(error);
        setLoading(false);
      }
    };

    fetchBillsData();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [next]);
//, billCategory, fromDate, toDate
  return (
    <Container className="payments-history mt-4 p-4 bg-light rounded">
      <Row className="justify-content-center">
        <Col lg={10}>
          {/* Loading Spinner */}
          {loading && (
            <div className="text-center">
              <Spinner animation="border" role="status">
                <span className="visually-hidden">Loading...</span>
              </Spinner>
            </div>
          )}

          {/* Error Alert
          {error && (
            <Alert variant="danger" className="text-center">
              {error}
            </Alert>
          )} */}

          {/* Payment History Table 
          !loading && !error &&*/}
          { (
            <Table bordered hover responsive className="text-center bg-white rounded">
              <thead className="bg-primary text-white">
                <tr>
                  <th>Bill Name</th>
                  <th>Total Bill Amount</th>
                  <th>Payment Mode</th>
                  <th>Due Date</th>
                  <th>Paid On</th>
                </tr>
              </thead>
              <tbody>
                {paymentHistoryList.length > 0 ? (
                  paymentHistoryList.map((payment, index) => (
                    <tr key={index} className={index % 2 === 0 ? 'bg-light' : 'bg-info'}>
                      <td>{payment.billName}</td>
                      <td>{payment.totalAmount}</td>
                      <td>{payment.paymentMode}</td>
                      <td>{payment.dueDate}</td>
                      <td>{payment.paidOn}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No payments found for the selected filters.</td>
                  </tr>
                )}
              </tbody>
            </Table>
          )}

          {/* Back Button */}
          <div className="text-center mt-4">
            <Button 
              variant="primary" 
              onClick={onBack}>
              Back
            </Button>
          </div>
        </Col>
      </Row>
    </Container>
  );
};

export default PaymentsHistoryComponent;
