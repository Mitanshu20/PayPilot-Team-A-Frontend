/**
 * @file Overview
 * This file contains the UpcomingBills component that displays a list of upcoming bills, 
 * allows filtering by title, category, and date range, and provides functionality to mark bills as paid.
 *
 *
 * @author Dimple Singhvi
 * @date 11-09-2024
 * 
 */


import React, { useState, useEffect } from 'react';
import { Card, Button, Container, Row, Col, Form, InputGroup, Alert, Badge } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { getUpcomingBills, markBillAsPaid } from '../service/BillManagerService'; // Importing service functions
import NavBar from '../components/NavBar';
import Footer from '../components/index/Footer';

// Main Component for displaying and managing upcoming bills
function UpcomingBills() {
  // State to hold the list of bills
  const [billList, setBillList] = useState([]);
  // State to manage filters for the bill list
  const [filters, setFilters] = useState({ title: '', category: 'All', fromDate: '', toDate: '' });
  // State to handle sorting
  const [sortOption, setSortOption] = useState('Due Soon'); // Default sorting
  // State to handle alert messages
  const [alert, setAlert] = useState(null);
  // Hook to programmatically navigate
  const navigate = useNavigate();

  // Fetch bills from the service when component mounts
  useEffect(() => {
    const fetchBills = async () => {
      try {
        const data = await getUpcomingBills(); // Using service function to fetch upcoming bills

        // Transform data to fit component state structure
        const bills = data.map(bill => ({
          id: bill.billId,
          title: bill.billName,
          amount: `₹${bill.amount.toFixed(2)}`, // Format amount as rupees
          dueDate: bill.dueDate,
          category: bill.billCategory,
          paid: bill.paymentStatus === 'paid'
        }));

        // Update state with fetched bills
        setBillList(bills);
      } catch (error) {
        console.error("Error fetching bills:", error);
      }
    };

    fetchBills();
  }, []); // Empty dependency array means this effect runs once when the component mounts

  // Handle marking a bill as paid
  const handleMarkAsPaid = async (id) => {
    try {
      const responseMessage = await markBillAsPaid(id); // Using service function to mark bill as paid
      // Update the UI with the new bill status
      const updatedBills = billList.map(bill => {
        if (bill.id === id) {
          return { ...bill, paid: true };
        }
        return bill;
      });
      setBillList(updatedBills);
      // Show success alert
      setAlert({ type: 'success', message: responseMessage });
    } catch (error) {
      console.error("Error marking bill as paid:", error);
      // Show error alert
      setAlert({ type: 'danger', message: 'Failed to mark bill as paid' });
    }
  };

  // Function to determine if the bill is due soon or due later
  const getDueStatus = (dueDate) => {
    const today = new Date();
    const due = stringToDate(dueDate);
    const timeDiff = (due - today) / (1000 * 60 * 60 * 24); // Difference in days

    if (timeDiff <= 15) {
      return { status: 'Due Soon', variant: 'warning' }; // Yellow for 'due soon'
    } else {
      return { status: 'Due Later', variant: 'primary' }; // Blue for 'due later'
    }
  };

  // Handle filter input changes
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prevFilters => {
      const updatedFilters = { ...prevFilters, [name]: value };

      // Validate dates
      const fromDate = new Date(updatedFilters.fromDate);
      const toDate = new Date(updatedFilters.toDate);

      if (fromDate && toDate) {
        if (fromDate > toDate) {
          setAlert({ type: 'danger', message: 'From Date cannot be after To Date' });
        } else if (toDate < fromDate) {
          setAlert({ type: 'danger', message: 'To Date cannot be before From Date' });
        } else {
          setAlert(null); // Clear alert if dates are valid
        }
      }

      return updatedFilters;
    });
  };

  // Handle sorting option changes
  const handleSortChange = (e) => {
    setSortOption(e.target.value);
  };

  // Convert string date (YYYY-MM-DD) to Date object
  const stringToDate = (dateString) => new Date(dateString);

  // Filter bills based on title, category, and date range
  const filteredBills = billList.filter(bill => {
    // Convert the bill's due date to a Date object
    const billDate = stringToDate(bill.dueDate);

    // Convert filter dates to Date objects if they are provided, otherwise use null
    const fromDate = filters.fromDate ? stringToDate(filters.fromDate) : null;
    const toDate = filters.toDate ? stringToDate(filters.toDate) : null;

    // Apply the filtering criteria:
    // 1. Check if the bill title includes the filter title (case-insensitive)
    // 2. Check if the bill category matches the filter category (case-insensitive), or if 'All' is selected
    // 3. Check if the bill date is after or equal to the 'fromDate' (if provided)
    // 4. Check if the bill date is before or equal to the 'toDate' (if provided)
    return (
      bill.title.toLowerCase().includes(filters.title.toLowerCase()) &&
      (filters.category === 'All' || bill.category.toLowerCase() === filters.category.toLowerCase()) &&
      (!fromDate || billDate >= fromDate) &&  // Only filter by fromDate if it is provided
      (!toDate || billDate <= toDate)        // Only filter by toDate if it is provided
    );
  });

  // Sort filtered bills based on the selected sorting option
  const sortedBills = filteredBills.sort((a, b) => {
    const dueDateA = stringToDate(a.dueDate);
    const dueDateB = stringToDate(b.dueDate);
    const today = new Date();

    if (sortOption === 'Due Soon') {
      return (dueDateA - today) - (dueDateB - today);
    } else { // 'Due Later'
      return (today - dueDateA) - (today - dueDateB);
    }
  });

  // Check if any filter is applied
  const anyFilterApplied = filters.title !== '' || filters.category !== 'All' || filters.fromDate !== '' || filters.toDate !== '';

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
      <h1 className="mt-4">Upcoming Bills</h1>

      {/* Alert Section */}
      {alert && (
        <Alert variant={alert.type} onClose={() => setAlert(null)} dismissible>
          {alert.message}
        </Alert>
      )}

      {/* Filter Section */}
      <Row className="mb-4">
        <Col md={3}>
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
        <Col md={3}>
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
        <Col md={3}>
          <InputGroup>
            <InputGroup.Text>From Date</InputGroup.Text>
            <Form.Control
              type="date"
              name="fromDate"
              value={filters.fromDate}
              onChange={handleFilterChange}
            />
          </InputGroup>
        </Col>
        <Col md={3}>
          <InputGroup>
            <InputGroup.Text>To Date</InputGroup.Text>
            <Form.Control
              type="date"
              name="toDate"
              value={filters.toDate}
              onChange={handleFilterChange}
            />
          </InputGroup>
        </Col>
      </Row>

      {/* Sorting Section */}
      <Row className="mb-4">
        <Col md={3}>
          <InputGroup>
            <InputGroup.Text>Sort By</InputGroup.Text>
            <Form.Select
              value={sortOption}
              onChange={handleSortChange}
            >
              <option value="Due Soon">Due Soon</option>
              <option value="Due Later">Due Later</option>
            </Form.Select>
          </InputGroup>
        </Col>
      </Row>

      {/* Bills Display Section */}
      {sortedBills.length > 0 ? (
        <Row>
          {sortedBills.map((bill) => {
            const { status, variant } = getDueStatus(bill.dueDate);

            return (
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
                      <Badge bg={variant}>{status}</Badge>
                    </Card.Text>
                    <Button
                      variant="success"
                      onClick={() => handleMarkAsPaid(bill.id)}
                      disabled={bill.paid}
                      className="me-2"
                    >
                      {bill.paid ? "Paid" : "Mark as Paid"}
                    </Button>
                    <Button
                      variant="primary"
                      onClick={() => navigate(`/payment/${bill.id}`)}
                      disabled={bill.paid}
                    >
                      Pay Now
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            );
          })}
        </Row>
      ) : (
        <Col>
          {anyFilterApplied ? (
            <Alert variant="info">
              No bills found with the selected filters. 
              {/* alert message displayed if no bills found for a selected filter */}
            </Alert>
          ) : (
            <Alert variant="warning">
              Please select at least one filter to display the bills.
            </Alert>
          )}
        </Col>
      )}
    </Container>
    <Footer/>
    </div>
  );
}

export default UpcomingBills;

