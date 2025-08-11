/**
 * Component for modifying or canceling a scheduled payment.
 * 
 * Author: Kalyan, Ananya
 * Date: 10-09-2024
 */


/* 
  BillSettingComponent 
  - Handles user input for selecting the bill category and date range, used for filtering in other components.

  State Management:
  - Directly updates billSettings in the TrackPaymentsPage component via props.

  Interaction:
  - Form inputs allow users to change settings. Clicking "Next" updates the data in other components, demonstrating the use of controlled components in React.
*/
import React from "react";
import { Form, Row, Col, Button } from "react-bootstrap";

const BillSettingComponent = ({ billSettings, setBillSettings, next, setNext,currentView,setCurrentView}) => {
  const handleInputChange = (e) => {
    const { name, value } = e.target;

    setBillSettings((prevSettings) => ({
      ...prevSettings,
      [name]: value,
    }));
  };

  const categories = [
    'All','House Rent', 'Debt Payments', 'Groceries', 'Internet charges', 
    'Retirement Deposits', 'Cell Phone Charges', 
  ];
  return (
    <div className="p-4">
      <h3 className="mb-4">Bill Settings</h3>
      <Form>
        {/* Bill Category */}
        <Form.Group as={Row} controlId="category" className="mb-3">
          <Form.Label column sm={3}>Bill Category:</Form.Label>
          <Col sm={9}>
            <Form.Control
              as="select"
              name="billCategory"
              value={billSettings.billCategory}
              onChange={handleInputChange}
            >
              {categories.map((category, index) => (
                <option key={index} value={category}>{category}</option>
              ))}
            </Form.Control>
          </Col>
        </Form.Group>

        {/* From Date */}
        <Form.Group as={Row} controlId="fromDate" className="mb-3">
          <Form.Label column sm={3}>From Date:</Form.Label>
          <Col sm={9}>
            <Form.Control
              type="date"
              name="fromDate"
              value={billSettings.fromDate}
              onChange={handleInputChange}
            />
          </Col>
        </Form.Group>

        {/* To Date */}
        <Form.Group as={Row} controlId="toDate" className="mb-3">
          <Form.Label column sm={3}>To Date:</Form.Label>
          <Col sm={9}>
            <Form.Control
              type="date"
              name="toDate"
              value={billSettings.toDate}
              onChange={handleInputChange}
            />
          </Col>
        </Form.Group>

        {/* Next Button */}
        <Button variant="primary" onClick={() => {setNext(!next);setCurrentView(currentView)}}>
          Next
        </Button>
      </Form>
    </div>
  );
};

export default BillSettingComponent;
