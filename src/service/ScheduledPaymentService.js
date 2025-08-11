
// /*
//  * Author: Mitanshu
//  * Date: 10-09-2024
//  */

import { useState } from "react";
import axios from "axios";
import { getAuthenticatedUser } from "./auth";

const backendURL = process.env.REACT_APP_BACKEND_URL;
/**
 * Generates a unique ID for a payment.
 *
 * @returns {string} A unique ID in the format PAY-{timestamp}-{randomNumber}.
 */
export const generateUniqueId = () => {
  const randomBuffer = new Uint32Array(1);
  window.crypto.getRandomValues(randomBuffer);
  const randomNumber = randomBuffer[0] % 10000; // Ensure it's between 0 and 9999
  return `PAY-${Date.now()}-${randomNumber}`;
};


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
 * Handles form submission to schedule a payment.
 *
 * @param {Object} e - The event object from the form submission.
 * @param {Object} formData - The form data for the payment.
 * @param {Object} selectedBill - The bill associated with the payment.
 * @param {Function} navigate - Function to navigate to a different route.
 */
export const handleSubmit = async (e, formData, selectedBill, navigate) => {
  e.preventDefault();
  
  const schedulePaymentId = generateUniqueId();
  const token = getAuthenticatedUser();
  try {
    await axios.post(`${backendURL}/paypilot/schedulePayments/bills/${selectedBill.billId}/create`, {
      ...formData,
      schedulePaymentId,
      billId: selectedBill.billId,
    }, {
            headers: {
               'Authorization': `Bearer ${token}` // Adding the authorization token in headers
             }
         });
    
    return true;
  } catch (error) {
    console.error('Error scheduling payments:', error);
    alert('Failed to schedule payments');
    return false;
  }
};


/**
 * Custom hook to manage form data state.
 *
 * @returns {[Object, Function]} An array containing the form data state and the state setter function.
 */
export const useFormData = () => {
  return useState({
    payeeName: '',
    address: '',
    bankDetails: '',
    payeeFrequency: 'WEEKLY',
    scheduleDate: '',
    amount: '',
    paymentMod: 'Online',
    paymentAccNo: '',
  });
};
