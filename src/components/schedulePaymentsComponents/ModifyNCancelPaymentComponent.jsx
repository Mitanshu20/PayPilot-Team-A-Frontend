/**
 * Component for modifying or canceling a scheduled payment.
 * 
 * Author: Shreeya, Mitanshu
 * Date: 10-09-2024
 */

import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Modal, Button } from 'react-bootstrap'; // Ensure react-bootstrap is installed
import { handleChange, handleUpdate, handleCancel } from '../../service/ModifyNCancelPaymentService';
import Footer from '../index/Footer';
import NavBar from '../NavBar';

/**
 * Component for modifying or canceling a scheduled payment.
 * 
 * Author: Shreeya, Mitanshu
 * Date: 10-09-2024
 */
const ModifyNCancelPaymentComponent = () => {
  const location = useLocation();
  const { payment, billId } = location.state || {};
  const navigate = useNavigate();

  const [formData, setFormData] = useState(payment || {});
  const [errors, setErrors] = useState({});
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [modalMessage, setModalMessage] = useState('');
  const [schedulePaymentId] = useState(formData.schedulePaymentId || payment?.schedulePaymentId);

  /**
   * Handles form submission for updating payment.
   * 
   * @param {Event} e - The submit event.
   */
  const handleFormSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission
    const success = await handleUpdate(e, formData, schedulePaymentId, billId, navigate, setErrors);
    if (success) {
      setModalMessage('Payment details updated successfully!');
    } else {
      setModalMessage('Failed to update payment details.');
    }
    setShowSuccessModal(true);
  };

  /**
   * Shows confirmation modal before canceling payment.
   */
  const showCancelConfirmation = () => {
    setShowConfirmModal(true);
  };

  /**
   * Handles the confirmation of canceling a payment.
   */
  const handleCancelPayment = async () => {
    setShowConfirmModal(false); // Hide confirmation modal
    const success = await handleCancel(schedulePaymentId, billId, navigate);
    if (success) {
      setModalMessage('Payment canceled successfully!');
    } else {
      setModalMessage('Failed to cancel payment.');
    }
    setShowSuccessModal(true); // Show success or failure message
  };

  /**
   * Closes the success modal and navigates to the previous page.
   */
  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    navigate(-1); // Navigate back to the previous page
  };

  return (
    <div>
      <NavBar/>
    <div className="container-fluid pb-3"
    style={{
      backgroundColor: '#E5D9F2',
      backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
      minHeight: '100vh', // Adjust for header and footer height
      paddingTop: '100px', // Add space for fixed header
     }}     
    
    >
      <h2 className="mb-4">Modify Payment</h2>
      <h4 className="mb-4">Bill ID: {billId}</h4>
      {payment && (
        <form onSubmit={handleFormSubmit}>
          {/* Form Fields */}
          <div className="mb-3">
            <label className="form-label">Payee Name:</label>
            <input
              type="text"
              name="payeeName"
              className="form-control"
              value={formData.payeeName || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              required
            />
            {errors.payeeName && <div className="text-danger">{errors.payeeName}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Address:</label>
            <input
              type="text"
              name="address"
              className="form-control"
              value={formData.address || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              required
            />
            {errors.address && <div className="text-danger">{errors.address}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Bank Details:</label>
            <input
              type="text"
              name="bankDetails"
              className="form-control"
              value={formData.bankDetails || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              required
            />
            {errors.bankDetails && <div className="text-danger">{errors.bankDetails}</div>}
          </div>
          <div className="mb-3">
            <label className="form-label">Payee Frequency:</label>
            <select
              name="payeeFrequency"
              className="form-select"
              value={formData.payeeFrequency || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
            >
              <option value="WEEKLY">WEEKLY</option>
              <option value="MONTHLY">MONTHLY</option>
              <option value="YEARLY">YEARLY</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Schedule Date:</label>
            <input
              type="date"
              name="scheduleDate"
              className="form-control"
              value={formData.scheduleDate ? formData.scheduleDate.split('T')[0] : ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Amount:</label>
            <input
              type="number"
              name="amount"
              className="form-control"
              value={formData.amount || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              step="0.01"
              required
            />
          </div>
          <div className="mb-3">
            <label className="form-label">Payment Mode:</label>
            <select
              name="paymentMod"
              className="form-select"
              value={formData.paymentMod || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
            >
              <option value="Online">Online</option>
              <option value="Offline">Offline</option>
            </select>
          </div>
          <div className="mb-3">
            <label className="form-label">Payment Account Number:</label>
            <input
              type="text"
              name="paymentAccNo"
              className="form-control"
              value={formData.paymentAccNo || ''}
              onChange={(e) => handleChange(e, formData, setFormData)}
              required
            />
            {errors.paymentAccNo && <div className="text-danger">{errors.paymentAccNo}</div>}
          </div>
          <button type="submit" className="btn btn-primary">Update Payment</button>
          <button type="button" onClick={showCancelConfirmation} className="btn btn-danger ms-2">
            Cancel Payment
          </button>
        </form>
      )}

      {/* Success Modal */}
      <Modal show={showSuccessModal} onHide={handleCloseSuccessModal} centered>
        <Modal.Header closeButton className="bg-success text-white">
          <Modal.Title>Success</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalMessage}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseSuccessModal}>
            Close
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Confirmation Modal */}
      <Modal show={showConfirmModal} onHide={() => setShowConfirmModal(false)} centered>
        <Modal.Header closeButton className="bg-warning text-dark">
          <Modal.Title>Confirm Cancellation</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to cancel this payment?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowConfirmModal(false)}>
            No
          </Button>
          <Button variant="primary" onClick={handleCancelPayment}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
    <Footer/>
    </div>
  );
};

export default ModifyNCancelPaymentComponent;
