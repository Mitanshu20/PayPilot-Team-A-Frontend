
/**
 * BillsOverviewSubPage Component
 * 
 * This component displays an overview of bills based on the filtering criteria passed from the BillsOverviewPage.
 * It allows users to edit, delete, and set reminders for bills.
 * 
 * @author Ayush Madan
 * @date 16-09-2024
 * 
 * State Variables:
 * - bills: Array of all bills fetched from the backend.
 * - filteredBills: Array of bills filtered based on the criteria passed from BillsOverviewPage.
 * - showAlert: Boolean to control the visibility of the success alert.
 * - error: String to store error messages.
 * 
 * Methods:
 * - fetchBills: Fetches all bills from the backend.
 * - handleEditBill: Navigates to the edit bill page with the selected bill's data.
 * - handleReminderSettings: Navigates to the reminder settings page with the selected bill's data.
 * - handleDeleteBill: Deletes the selected bill after user confirmation.
 */

import React, { useState, useEffect } from 'react';
import { Container, Card, Row, Col, Button, Alert } from 'react-bootstrap';
import { useNavigate, useLocation } from 'react-router-dom';
import { getBillOverview } from '../service/BillManagerService';
import { deleteBill } from '../service/BillService';
import NavBar from "../components/NavBar";
import Footer from "../components/index/Footer";
import Swal from 'sweetalert2';

function BillsOverviewSubPage() {
  const navigate = useNavigate();
  const { state } = useLocation(); // Retrieve passed state (form data)
  const [bills, setBills] = useState([]);
  const [filteredBills, setFilteredBills] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [error, setError] = useState('');

  // Fetch all bills on component mount
  useEffect(() => {
    const fetchBills = async () => {
      try {
        const allBills = await getBillOverview();
        if (allBills) {
          setBills(allBills);
        } else {
          setBills([]);
        }
      } catch (error) {
        console.error('Error fetching bills:', error);
      }
    };
    fetchBills();
  }, []);

  // Filter bills based on state passed from BillOverviewPage
  useEffect(() => {
    if (bills && bills.length > 0 && state) {
      const filtered = bills.filter((bill) => {
        const matchCategory =
          state.billCategory === 'All' || bill.billCategory.toLowerCase() === state.billCategory.toLowerCase();
        const matchStatus =
          state.billStatus === 'All' || bill.paymentStatus.toLowerCase() === state.billStatus.toLowerCase();
        const billDueDate = new Date(bill.dueDate);
        const fromDate = state.billDateFrom ? new Date(state.billDateFrom) : null;
        const toDate = state.billDateTo ? new Date(state.billDateTo) : null;
        const matchDateRange =
          (!fromDate || billDueDate >= fromDate) && (!toDate || billDueDate <= toDate);
        return matchCategory && matchStatus && matchDateRange;
      });
      setFilteredBills(filtered);
    }
  }, [bills, state]);

  /**
   * handleEditBill
   * 
   * Navigates to the edit bill page with the selected bill's data.
   * 
   * @param {Object} bill - The bill to be edited.
   */
  const handleEditBill = (bill) => {
    navigate('/edit-bill', { state: { bill } });
  };

  /**
   * handleReminderSettings
   * 
   * Navigates to the reminder settings page with the selected bill's data.
   * 
   * @param {Object} bill - The bill for which reminder settings are to be configured.
   */
  const handleReminderSettings = (bill) => {
    navigate('/bill-reminders', { state: { bill } });
  };

  /**
   * handleDeleteBill
   * 
   * Deletes the selected bill after user confirmation.
   * 
   * @param {Object} bill - The bill to be deleted.
   */
  const handleDeleteBill = async (bill) => {
    const result = await Swal.fire({
      title: 'Are you sure?',
      text: 'You will not be able to recover this bill!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#593196',
      cancelButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it!'
    });

    if (result.isConfirmed) {
      try {
        const deleteResult = await deleteBill(bill.billId);
        if (deleteResult) {
          window.location.reload();
        } else {
          setError('Failed to delete bill');
        }
      } catch (error) {
        console.error('Error deleting bill:', error);
        setError('Error deleting bill');
      }
    }
  }

  return (
    <div>
      <NavBar />   
        <Container fluid
        style={{
        backgroundColor: '#E5D9F2',
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
        minHeight: 'calc(100vh - 55px)', // Adjust for header and footer height
        paddingTop: '100px', // Add space for fixed header
        }}>
          {showAlert && (
            <Alert variant="success" onClose={() => setShowAlert(false)} dismissible>
              Bill deleted successfully!
            </Alert>
          )}

          {error && (
            <Alert variant="danger" onClose={() => setError('')} dismissible>
              {error}
            </Alert>
          )}

          <h1 className="text-center mb-4">Bills Overview</h1>
          {filteredBills.length > 0 ? (
            <Row xs={1} sm={2} md={3} lg={4} xl={4} className="g-4">
              {filteredBills.map((bill) => (
                <Col key={bill.billId}>
                  <Card className="shadow-lg border-light rounded mb-3">
                    <Card.Header className='text-center'> <h4>{bill.billName}</h4> </Card.Header>
                    <Card.Body className="p-4">
                      <p><strong>Id:</strong> {bill.billId}</p>
                      <p><strong>Category:</strong> {bill.billCategory}</p>
                      <p><strong>Due Date:</strong> {bill.dueDate}</p>
                      <p><strong>Amount:</strong> ₹{bill.amount}</p>
                      <p><strong>Status:</strong> {bill.paymentStatus}</p>
                      <p><strong>Reminder Frequency:</strong> {bill.reminderFrequency}</p>
                      <p><strong>Recurring:</strong> {bill.isRecurring ? 'True' : 'False'}</p>
                      <p><strong>Notes:</strong> {bill.notes}</p>
                    </Card.Body>
                    <Card.Footer>
                      <div className="d-flex justify-content-center">
                        <Button variant="primary" onClick={() => handleEditBill(bill)} className="me-2">
                          Edit
                        </Button>
                        <Button variant="danger" onClick={() => handleDeleteBill(bill)} className="me-2">
                          Delete
                        </Button>
                        <Button onClick={() => handleReminderSettings(bill)} className="me-2">
                          Reminder Settings
                        </Button>
                      </div>
                    </Card.Footer>
                  </Card>
                </Col>
              ))}
            </Row>
          ) : (
            <Alert variant="warning" className="text-center">
              No bills found for the selected criteria.
            </Alert>
          )}
        </Container>
      <Footer/>    
    </div>
  );
}

export default BillsOverviewSubPage;
