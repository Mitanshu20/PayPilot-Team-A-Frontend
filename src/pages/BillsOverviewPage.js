/**
 * BillsOverview Component
 * 
 * This component renders a form for filtering bills based on category, status, and date range.
 * It uses React Bootstrap for styling and layout.
 * 
 * @author Ayush Madan
 * @date 16-09-2024
 *
 * 
 * State Variables:
 * - billCategory: The category of the bill (default: "All").
 * - billStatus: The payment status of the bill .
 * - billDateFrom: The start date for filtering bills.
 * - billDateTo: The end date for filtering bills.
 * 
 * Methods:
 * - handleSubmit: Handles the form submission and navigates to the bill overview subpage with the form data.
 */

import React, { useState } from "react";
import { Form, Button, Container, Row, Col, InputGroup } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import Footer from "../components/index/Footer";
import "react-datepicker/dist/react-datepicker.css";

const BillsOverview = () => {
  // State variables for form inputs
  const [billCategory, setBillCategory] = useState("All");
  const [billStatus, setBillStatus] = useState("");
  const [billDateFrom, setBillDateFrom] = useState(null);
  const [billDateTo, setBillDateTo] = useState(null);
  const navigate = useNavigate();

  /**
   * handleSubmit
   * 
   * Handles the form submission, prevents the default form submission behavior,
   * and navigates to the bill overview subpage with the form data.
   * 
   * @param {Event} e - The form submission event.
   */
  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/bill-overview-subpage", {
      state: {
        billCategory,
        billStatus,
        billDateFrom,
        billDateTo,
      },
    });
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
       }}>
        <Row className="justify-content-center">
          <Col>
            <h1 className="text-center mb-4">Bills Overview</h1>
            <Form onSubmit={handleSubmit} className="mx-auto" style={{ maxWidth: '600px' }}>
              
              {/* Bill Category */}
              <Form.Group controlId="billCategory" className="mb-3">
                <Form.Label>Bill Category</Form.Label>
                <Form.Control
                  as="select"
                  value={billCategory}
                  onChange={(e) => setBillCategory(e.target.value)}
                >
                  <option>All</option>
                  <option>Debt Payments</option>
                  <option>House Rent</option>
                  <option>Groceries</option>
                  <option>Internet Charges</option>
                  <option>Retirement Charges</option>
                  <option>Cell phone charges</option>
                </Form.Control>
              </Form.Group>

              {/* Bill Date From */}
              <Form.Group controlId="billDateFrom" className="mb-3">
                <Form.Label>Bill Date From</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="date"
                    value={billDateFrom}
                    onChange={(e) => setBillDateFrom(e.target.value)}
                    onFocus={(e) => e.target.showPicker()}
                  />
                </InputGroup>
              </Form.Group>

              {/* Bill Date To */}
              <Form.Group controlId="billDateTo" className="mb-3">
                <Form.Label>Bill Date To</Form.Label>
                <InputGroup>
                  <Form.Control
                    type="date"
                    value={billDateTo}
                    onChange={(e) => setBillDateTo(e.target.value)}
                    onFocus={(e) => e.target.showPicker()}
                    min={billDateFrom}
                  />
                </InputGroup>
              </Form.Group>

              {/* Bill Status */}
              <Form.Group controlId="billStatus" className="mb-3">
                <Form.Label>Payment Status</Form.Label>
                <Form.Control
                  as="select"
                  value={billStatus}
                  onChange={(e) => setBillStatus(e.target.value)}
                  required
                > 
                  <option value="">Select payment status</option>
                  <option>Unpaid</option>
                  <option>Paid</option>
                </Form.Control>
              </Form.Group>

              {/* Submit Button */}
              <Button type="submit" variant="primary" className="w-100">
                Submit
              </Button>
            </Form>
          </Col>
        </Row>
      </Container>
    <Footer/>    
    </div>
  );
};

export default BillsOverview;
