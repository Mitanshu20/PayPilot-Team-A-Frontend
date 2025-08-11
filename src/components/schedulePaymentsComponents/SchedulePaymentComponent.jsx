import React from "react";
import { useNavigate } from "react-router-dom";
import { handleChange, handleSubmit, useFormData, validateForm } from "../../service/ScheduledPaymentService";
import { Modal, Button } from 'react-bootstrap';
import { CheckCircle } from 'react-bootstrap-icons'; // Use this if you have react-bootstrap-icons installed
/**
 * Component for scheduling a payment.
 * 
 * Author: Mitanshu, Shreeya
 * Date: 10-09-2024
 * 
 * @param {Object} props - Component props.
 * @param {Object} props.selectedBill - The bill selected for scheduling the payment.
 * @param {Object} props.billSettings - Settings related to the bill.
 * @returns {JSX.Element} - Rendered component.
 */
const SchedulePaymentComponent = ({ selectedBill, billSettings }) => {
  const navigate = useNavigate();
  
  const [formData, setFormData] = useFormData();
  const [errors, setErrors] = React.useState({});
  const [showModal, setShowModal] = React.useState(false);

  /**
   * Handles form submission, validates data, and calls handleSubmit if validation passes.
   * 
   * @param {Event} e - The submit event.
   */
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    if (Object.keys(validationErrors).length === 0) {
      const success = await handleSubmit(e, formData, selectedBill, navigate);
      if (success) {
        setShowModal(true);
      }
    } else {
      setErrors(validationErrors);
    }
  };

  /**
   * Handles closing the modal and navigating to the previous page.
   */
  const handleCloseModal = () => {
    setShowModal(false);
    navigate(-1); // Navigates back to the previous page
  };

  return (
    <div className="container my-4">
      <h2 className="mb-4">Schedule Payment</h2>
      
      <div className="mb-4">
        <h4>Selected Bill</h4>
        <p>{selectedBill.billName} - ₹{selectedBill.amount} - Due: {selectedBill.dueDate}</p>
      </div>

      <h3>Payment Details</h3>
      <form onSubmit={handleFormSubmit}>
        <div className="row">
          <div className="col-md-6">
            <div className="mb-3">
              <label htmlFor="payeeName" className="form-label">Payee Name:</label>
              <input
                type="text"
                id="payeeName"
                name="payeeName"
                className="form-control"
                value={formData.payeeName}
                onChange={(e) => handleChange(e, formData, setFormData)}
                required
              />
              {errors.payeeName && <div className="text-danger">{errors.payeeName}</div>}
            </div>
            
            <div className="mb-3">
              <label htmlFor="address" className="form-label">Address:</label>
              <input
                type="text"
                id="address"
                name="address"
                className="form-control"
                value={formData.address}
                onChange={(e) => handleChange(e, formData, setFormData)}
                required
              />
              {errors.address && <div className="text-danger">{errors.address}</div>}
            </div>
            
            <div className="mb-3">
              <label htmlFor="bankDetails" className="form-label">Bank Details:</label>
              <input
                type="text"
                id="bankDetails"
                name="bankDetails"
                className="form-control"
                value={formData.bankDetails}
                onChange={(e) => handleChange(e, formData, setFormData)}
                required
              />
              {errors.bankDetails && <div className="text-danger">{errors.bankDetails}</div>}
            </div>
            
            <div className="mb-3">
              <label htmlFor="payeeFrequency" className="form-label">Payee Frequency:</label>
              <select
                id="payeeFrequency"
                name="payeeFrequency"
                className="form-select"
                value={formData.payeeFrequency}
                onChange={(e) => handleChange(e, formData, setFormData)}
              >
                <option value="WEEKLY">WEEKLY</option>
                <option value="MONTHLY">MONTHLY</option>
                <option value="YEARLY">YEARLY</option>
              </select>
            </div>
          </div>

          <div className="col-md-6">
            <div className="mb-3">
              <label htmlFor="scheduleDate" className="form-label">Schedule Date:</label>
              <input
                type="date"
                id="scheduleDate"
                name="scheduleDate"
                className="form-control"
                value={formData.scheduleDate}
                onChange={(e) => handleChange(e, formData, setFormData)}
                required
              />
            </div>

            <div className="mb-3">
              <label htmlFor="amount" className="form-label">Amount:</label>
              <input
                type="number"
                id="amount"
                name="amount"
                className="form-control"
                value={formData.amount}
                onChange={(e) => handleChange(e, formData, setFormData)}
                step="0.01"
                required
              />
            </div>
            
            <div className="mb-3">
              <label htmlFor="paymentMod" className="form-label">Payment Mode:</label>
              <select
                id="paymentMod"
                name="paymentMod"
                className="form-select"
                value={formData.paymentMod}
                onChange={(e) => handleChange(e, formData, setFormData)}
              >
                <option value="Online">Online</option>
                <option value="Offline">Offline</option>
              </select>
            </div>
            
            <div className="mb-3">
              <label htmlFor="paymentAccNo" className="form-label">Payment Account Number:</label>
              <input
                type="text"
                id="paymentAccNo"
                name="paymentAccNo"
                className="form-control"
                value={formData.paymentAccNo}
                onChange={(e) => handleChange(e, formData, setFormData)}
                required
              />
              {errors.paymentAccNo && <div className="text-danger">{errors.paymentAccNo}</div>}
            </div>
          </div>
        </div>
        
        <button type="submit" className="btn btn-primary">Schedule Payment</button>
      </form>

      {/* Success Modal */}
      <Modal show={showModal} onHide={() => setShowModal(false)} centered>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>
            <CheckCircle size={24} className="me-2" />
            Success
          </Modal.Title>
        </Modal.Header>
        <Modal.Body className="text-center">
          <h4>Your payment has been scheduled successfully!</h4>
          <p>Thank you for scheduling your payment with us. You can check your scheduled payments in the dashboard.</p>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="success" onClick={handleCloseModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default SchedulePaymentComponent;
