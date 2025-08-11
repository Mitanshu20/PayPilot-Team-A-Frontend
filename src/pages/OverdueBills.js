/**
 * @file Overview
 * This file contains the OverdueBills component that displays a list of overdue bills,
 * allows filtering by title, category, and sorting by overdue days, and provides functionality to mark bills as paid.
 *
 * @author Esha Thakur
 * @date 06-09-2024
 */


import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Form, InputGroup, Alert, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/index/Footer';
import { getOverdueBills, markBillAsPaid } from '../service/BillManagerService'; // Import service functions

/**
 * Main component for displaying and managing overdue bills.
 * Handles fetching, filtering, and displaying overdue bills and marking them as paid.
 *
 * @returns {JSX.Element} A component that renders a list of overdue bills with filters, sorting, and payment functionality.
 */
function OverdueBills() {
  // State to store the list of overdue bills fetched from the server
  const [billList, setBillList] = useState([]);

  // State to handle the filters for the bill list (title, category, and sorting order)
  const [filters, setFilters] = useState({ title: '', category: 'All', sortOrder: '' });

  // State to handle alerts for various actions (e.g., successful or failed payment)
  const [alert, setAlert] = useState(null);

  // Hook to programmatically navigate to other routes (e.g., payment page)
  const navigate = useNavigate();

  /**
   * useEffect hook to fetch the list of overdue bills when the component mounts.
   * This hook calls an asynchronous function to fetch the data and updates the component state with the retrieved bills.
   */
  useEffect(() => {
    const fetchBills = async () => {
      try {
        // Fetch overdue bills from the service
        const data = await getOverdueBills();

        // Map the fetched bills data into a more usable format for the component
        const bills = data.map(bill => ({
          id: bill.billId,
          title: bill.billName,
          amount: `₹${bill.amount.toFixed(2)}`, // Format the amount in rupees
          dueDate: bill.dueDate,
          category: bill.billCategory,
          overdueDays: calculateOverdueDays(bill.dueDate),
          paid: bill.paymentStatus === 'paid',
        }));

        // Update the state with the formatted list of bills
        setBillList(bills);
      } catch (error) {
        console.error('Error fetching overdue bills:', error);
      }
    };

    fetchBills();  // Call the fetchBills function when the component mounts
  }, []);

  /**
   * Function to calculate the number of overdue days based on the due date.
   *
   * @param {string} dueDate - The due date of the bill in YYYY-MM-DD format.
   * @returns {number} The number of days the bill is overdue. If the bill is not overdue, it returns 0.
   */
  const calculateOverdueDays = (dueDate) => {
    const due = new Date(dueDate);
    const today = new Date();

    // Calculate the difference between today's date and the due date in milliseconds
    const diffTime = today - due;

    // Convert the difference from milliseconds to days and return the result
    return Math.floor(diffTime / (1000 * 60 * 60 * 24));
  };

  /**
   * Function to handle marking a bill as paid.
   * This function sends a request to the server to mark the bill as paid and updates the UI accordingly.
   *
   * @param {number} id - The ID of the bill to be marked as paid.
   */
  const handleMarkAsPaid = async (id) => {
    try {
      // Call the service function to mark the bill as paid
      const responseMessage = await markBillAsPaid(id);

      // Update the bill list in the UI to reflect the payment status change
      const updatedBills = billList.map(bill => {
        if (bill.id === id) {
          return { ...bill, paid: true };  // Update the paid status of the selected bill
        }
        return bill;
      });

      // Update the state with the modified bill list
      setBillList(updatedBills);

      // Display a success alert to the user
      setAlert({ type: 'success', message: responseMessage });
    } catch (error) {
      console.error('Error marking bill as paid:', error);

      // Display an error alert if the payment fails
      setAlert({ type: 'danger', message: 'Failed to mark bill as paid' });
    }
  };

  /**
   * Function to handle changes in the filter inputs (title, category, and sorting order).
   * This updates the filter state to reflect the user's input.
   *
   * @param {Object} e - The event object from the input change.
   */
  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  /**
   * Filter the bill list based on the selected filters (title and category).
   */
  const filteredBills = billList.filter(bill => {
    return (
      // Filter bills based on the title (case-insensitive) and category
      bill.title.toLowerCase().startsWith(filters.title.toLowerCase()) &&
      (filters.category === 'All' || bill.category.toLowerCase().includes(filters.category.toLowerCase()))
    );
  });

  /**
   * Sort the filtered bill list based on the number of overdue days.
   * The sorting order can be ascending or descending based on user selection.
   */
  const sortedBills = filteredBills.sort((a, b) => {
    const overdueByA = a.overdueDays || 0;
    const overdueByB = b.overdueDays || 0;

    if (filters.sortOrder === 'asc') {
      return overdueByA - overdueByB;  // Sort in ascending order of overdue days
    } else if (filters.sortOrder === 'desc') {
      return overdueByB - overdueByA;  // Sort in descending order of overdue days
    }
    return 0;  // No sorting if no sort order is selected
  });

  return (


    <div>
    <NavBar/>
   <Container className="py-5 mt-5"
      fluid
      style={{
      backgroundColor: '#E5D9F2',
      backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
      minHeight: 'calc(100vh - 100px)', // Adjust for header and footer height
      paddingTop: '100px', // Add space for fixed header
     }}
    >
    <Container>
      <h1 className="mt-4">Overdue Bills</h1>

      {/* Alert Section */}
      {alert && (
        <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible>
          {alert.message}
        </Alert>
      )}

      {/* Filter and Sorting Section */}
      <Row className="mb-4">
        <Col md={4}>
          <InputGroup>
            <InputGroup.Text>Title</InputGroup.Text>
            <Form.Control
              type="text"
              name="title"
              placeholder="Search by title"
              value={filters.title}
              onChange={handleFilterChange}
            />
          </InputGroup>
        </Col>
        <Col md={4}>
          <InputGroup>
            <InputGroup.Text>Category</InputGroup.Text>
            <Form.Select
              name="category"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="All">All</option>
              <option value="Debt Payments">Debt Payments</option>
              <option value="House Rent">House Rent</option>
              <option value="Groceries">Groceries</option>
              <option value="Internet Charges">Internet Charges</option>
              <option value="Retirement Charges">Retirement Charges</option>
              <option value="Cell phone charges">Cell phone charges</option>
            </Form.Select>
          </InputGroup>
        </Col>
        <Col md={4}>
          <InputGroup>
            <InputGroup.Text>Sort (Overdue By)</InputGroup.Text>
            <Form.Select
              name="sortOrder"
              value={filters.sortOrder}
              onChange={handleFilterChange}
            >
              <option value="">Select Sort Order</option>
              <option value="asc">Ascending</option>
              <option value="desc">Descending</option>
            </Form.Select>
          </InputGroup>
        </Col>
      </Row>

      {/* Bills Display Section */}
      {sortedBills.length > 0 ? (
        <Row>
          {sortedBills.map(bill => (
            <Col key={bill.id} sm={12} md={6} lg={4} className="mb-4">
              <Card>
                <Card.Body>
                  <Card.Title>{bill.title}</Card.Title>
                  <Card.Text>
                    Amount: {bill.amount}
                    <br />
                    Due Date: {bill.dueDate}
                    <br />
                    Category: {bill.category}
                    <br />
                    Overdue by: {bill.overdueDays} days
                    <br />
                    <Badge bg="danger">Overdue</Badge>
                  </Card.Text>
                  <Button
                    variant="success"
                    onClick={() => handleMarkAsPaid(bill.id)}
                    disabled={bill.paid}  // Disable button if already paid
                    className="me-2"
                  >
                    {bill.paid ? "Paid" : "Mark as Paid"}
                  </Button>
                  <Button
                    variant="primary"
                    onClick={() => navigate(`/payment/${bill.id}`)}
                    disabled={bill.paid}  // Disable "Pay Now" button if already paid
                  >
                    Pay Now
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <Col>
          <Alert variant="info">No overdue bills match the selected filters.</Alert>
        </Col>
      )}
    </Container>
    </Container>
    <Footer/>
    </div>
  );
}

export default OverdueBills;