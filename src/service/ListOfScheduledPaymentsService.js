/*
 * Author: Mitanshu
 * Date: 10-09-2024
 */

import axios from 'axios';
import { getAuthenticatedUser } from './auth';
const backendURL = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${backendURL}`; // Hardcoded Base URL

/**
 * Fetches scheduled payments for a specific bill.
 *
 * @param {number} billId - The ID of the bill for which scheduled payments are fetched.
 * @param {Function} setPayments - Function to update the state with the fetched payments.
 * @param {Function} setError - Function to update the state with any error message.
 */
export const fetchScheduledPayments = async (billId, setPayments, setError) => {
  try {
    const token = getAuthenticatedUser();
    const response = await axios.get(`${API_URL}/paypilot/schedulePayments/bills/${billId}/payments`,{
      headers:{
         'Authorization': `Bearer ${token}`,
      
    }});
    setPayments(response.data);
  } catch (error) {
    console.error('Error fetching scheduled payments:', error);
    setError('No payments available for this bill');
  }
};

/**
 * Navigates to the modify payment view with the selected payment details.
 *
 * @param {Function} navigate - Function to navigate to a different route.
 * @param {Array} payments - The list of payments for the selected bill.
 * @param {number} selectedPaymentId - The ID of the payment to modify.
 * @param {number} billId - The ID of the bill associated with the payment.
 */
export const modifyPayment = (navigate, payments, selectedPaymentId, billId) => {
  if (selectedPaymentId) {
    const payment = payments.find(p => p.scheduledPayment.schedulePaymentId === selectedPaymentId);
    navigate('/modify-payment', { state: { payment: payment.scheduledPayment, billId } });
  } else {
    return { success: false, message: 'Please select a payment to modify.' };
  }
};

/**
 * Cancels the selected payment and updates the payment list.
 *
 * @param {number} selectedPaymentId - The ID of the payment to cancel.
 * @param {number} billId - The ID of the bill associated with the payment.
 * @param {Array} payments - The list of payments for the selected bill.
 * @param {Function} setPayments - Function to update the state with the remaining payments after cancellation.
 */
export const cancelPayment = async (selectedPaymentId, billId, payments, setPayments) => {
  if (selectedPaymentId) {
    try {
      const token = getAuthenticatedUser();
      await axios.delete(`${API_URL}/paypilot/schedulePayments/bills/${billId}/delete/${selectedPaymentId}`,{
        headers:{
           'Authorization': `Bearer ${token}`,
        
      }});
      setPayments(payments.filter(p => p.scheduledPayment.schedulePaymentId !== selectedPaymentId));
      return { success: true, message: 'Payment canceled successfully.' };
    } catch (error) {
      console.error('Error canceling payment:', error);
      return { success: false, message: 'Failed to cancel payment' };
    }
  } else {
    return { success: false, message: 'Please select a payment to cancel.' };
  }
};

/**
 * Formats a date string to the YYYY-MM-DD format.
 *
 * @param {string} dateString - The date string to format.
 * @returns {string} The formatted date string or 'N/A' if the input is invalid.
 */
export const formatDate = (dateString) => {
  if (!dateString) return 'N/A';
  const date = new Date(dateString);
  return date.toISOString().split('T')[0];
};

