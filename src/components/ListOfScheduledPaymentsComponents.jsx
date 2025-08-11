/*
 * Author: Shreeya, Mitanshu, Kalyan
 * Date: 10-09-2024
 */


// ListOfScheduledPaymentsComponent.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal, Button } from 'react-bootstrap'; // Ensure react-bootstrap is installed
import { fetchScheduledPayments, modifyPayment, cancelPayment, formatDate } from '../service/ListOfScheduledPaymentsService';

/**
 * ListOfScheduledPaymentsComponent displays a list of scheduled payments for the selected bill.
 * It allows users to select a payment to modify or cancel.
 *
 * @param {Object} props - Component props.
 * @param {Object} props.selectedBill - The selected bill for which scheduled payments are to be displayed.
 */
const ListOfScheduledPaymentsComponent = ({ selectedBill }) => {
  const [payments, setPayments] = useState([]);
  const [selectedPaymentId, setSelectedPaymentId] = useState(null);
  const [error, setError] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false); // For cancel confirmation modal
  const [showSuccessModal, setShowSuccessModal] = useState(false); // For success/failure modal
  const [modalMessage, setModalMessage] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedBill.billId) {
      fetchScheduledPayments(selectedBill.billId, setPayments, setError);
    }
  }, [selectedBill.billId]);

  /**
   * Handles showing the cancel confirmation modal.
   */
  const handleShowCancelConfirmation = (paymentId) => {
    setSelectedPaymentId(paymentId);
    setModalMessage('Are you sure you want to cancel this payment?');
    setShowConfirmModal(true);
  };

  /**
   * Handles the cancellation of a payment.
   */
  const handleCancelPayment = async () => {
    if (selectedPaymentId) {
      const result = await cancelPayment(selectedPaymentId, selectedBill.billId, payments, setPayments);
      setModalMessage(result.message);
      setShowConfirmModal(false); // Hide the modal after operation
      setShowSuccessModal(true); // Show the success or failure modal
    }
  };

  /**
   * Closes the confirmation modal.
   */
  const handleCloseConfirmModal = () => {
    setShowConfirmModal(false);
  };

  /**
   * Closes the success modal.
   */
  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-4">List of Scheduled Payments for Bill: {selectedBill.billName} (ID: {selectedBill.billId})</h2>
      {payments.length > 0 ? (
        <div>
          {payments.map(payment => (
            <div key={payment.scheduledPayment.schedulePaymentId} className="card mb-3">
              <div className="card-body">
                <div className="form-check">
                  <input
                    type="radio"
                    id={`payment-${payment.scheduledPayment.schedulePaymentId}`}
                    name="payment"
                    className="form-check-input"
                    value={payment.scheduledPayment.schedulePaymentId}
                    onChange={() => setSelectedPaymentId(payment.scheduledPayment.schedulePaymentId)}
                  />
                  <label htmlFor={`payment-${payment.scheduledPayment.schedulePaymentId}`} className="form-check-label">
                    <div>Payee Name: {payment.scheduledPayment.payeeName || 'N/A'}</div>
                    <div className="text-muted">Payment ID: {payment.scheduledPayment.schedulePaymentId || 'N/A'}</div>
                    <div className="text-muted">Scheduled: {formatDate(payment.scheduledPayment.scheduleDate) || 'N/A'}</div>
                  </label>
                </div>
              </div>
            </div>
          ))}
          <div className="mt-3">
            <button onClick={() => modifyPayment(navigate, payments, selectedPaymentId, selectedBill.billId)} className="btn btn-primary me-2">Modify</button>
            <button onClick={() => handleShowCancelConfirmation(selectedPaymentId)} className="btn btn-danger">Cancel</button>
          </div>
        </div>
      ) : (
        <p>{error || 'No scheduled payments available for this bill.'}</p>
      )}

      {/* Confirmation Modal for Cancel */}
      <Modal show={showConfirmModal} onHide={handleCloseConfirmModal} centered>
        <Modal.Header closeButton className="bg-warning text-dark">
          <Modal.Title>Confirm Cancellation</Modal.Title>
        </Modal.Header>
        <Modal.Body>{modalMessage}</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseConfirmModal}>
            No
          </Button>
          <Button variant="primary" onClick={handleCancelPayment}>
            Yes
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Success or Failure Modal */}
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
    </div>
  );
};

export default ListOfScheduledPaymentsComponent;
