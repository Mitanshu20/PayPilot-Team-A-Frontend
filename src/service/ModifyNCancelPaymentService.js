/*
 * Author: Mitanshu
 * Date: 10-09-2024
 */
import axios from 'axios';
import { getAuthenticatedUser } from './auth';

const backendURL = process.env.REACT_APP_BACKEND_URL;
/**
 * Handles input changes for form fields.
 *
 * @param {Object} e - The event object from the input change.
 * @param {Object} formData - The current form data.
 * @param {Function} setFormData - Function to update the form data state.
 */
export const handleChange = (e, formData, setFormData) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};

/**
 * Validates form data according to specific rules.
 *
 * @param {Object} formData - The form data to validate.
 * @returns {Object} An object containing validation errors.
 */
export const validateForm = (formData) => {
  const errors = {};
  // Name validation: Only alphabets
  if (!/^[a-zA-Z\s]+$/.test(formData.payeeName)) {
    errors.payeeName = "Payee name should only contain alphabets.";
  }
  // Address validation: More than 10 characters
  if (formData.address.length <= 10) {
    errors.address = "Address must be more than 10 characters.";
  }
  // Bank details validation: Only alphabets
  if (!/^[a-zA-Z\s]+$/.test(formData.bankDetails)) {
    errors.bankDetails = "Bank details should only contain alphabets.";
  }
  // Bank account number validation: 10-20 digits
  if (!/^\d{10,20}$/.test(formData.paymentAccNo)) {
    errors.paymentAccNo = "Payment account number must be between 10 and 20 digits.";
  }
  return errors;
};

/**
 * Handles updating a payment with the provided form data.
 *
 * @param {Object} e - The event object from the form submission.
 * @param {Object} formData - The updated form data for the payment.
 * @param {number} schedulePaymentId - The ID of the scheduled payment to update.
 * @param {number} billId - The ID of the bill associated with the payment.
 * @param {Function} navigate - Function to navigate to a different route.
 * @param {Function} setErrors - Function to update the form validation errors state.
 * @returns {Promise<boolean>} True if the update was successful, false otherwise.
 */
export const handleUpdate = async (e, formData, schedulePaymentId, billId, navigate, setErrors) => {
  e.preventDefault();

  const validationErrors = validateForm(formData);
  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return false; // Indicate failure due to validation errors
  }

  if (!schedulePaymentId) {
    alert('Payment ID is missing.');
    return false; // Indicate failure due to missing ID
  }

  try {
    const token = getAuthenticatedUser();
    await axios.put(`${backendURL}/paypilot/schedulePayments/bills/${billId}/update/${schedulePaymentId}`, formData,{
      headers:{
         'Authorization': `Bearer ${token}`,
      
    }});
    return true; // Indicate success
  } catch (error) {
    console.error('Error updating payment:', error);
    return false; // Indicate failure
  }
};

/**
 * Handles canceling a payment.
 *
 * @param {number} schedulePaymentId - The ID of the payment to cancel.
 * @param {number} billId - The ID of the bill associated with the payment.
 * @param {Function} navigate - Function to navigate to a different route.
 * @returns {Promise<boolean>} True if the cancelation was successful, false otherwise.
 */
export const handleCancel = async (schedulePaymentId, billId, navigate) => {
  if (!schedulePaymentId) {
    alert('Payment ID is missing.');
    return false; // Indicate failure due to missing ID
  }

  try {
    const token = getAuthenticatedUser();
    await axios.delete(`${backendURL}/paypilot/schedulePayments/bills/${billId}/delete/${schedulePaymentId}`,{
      headers:{
         'Authorization': `Bearer ${token}`,
      
    }});
    return true; // Indicate success
  } catch (error) {
    console.error('Error canceling payment:', error);
    return false; // Indicate failure
  }
};
