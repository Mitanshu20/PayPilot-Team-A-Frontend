/*
 * Author: Mitanshu
 * Date: 10-09-2024
 */

import axios from 'axios';
import { authenticatedUserDetails, getAuthenticatedUser } from "./auth"; // Module to get the authenticated user's token
const backendURL = process.env.REACT_APP_BACKEND_URL; // Backend URL fetched from environment variables
/**
 * Fetches all bills.
 *
 * @param {Function} setLoading - Function to set the loading state.
 * @param {Function} setError - Function to set the error state.
 * @returns {Promise<Array>} The list of all bills.
 */

export const getAllBills = async (setLoading, setError) => {
  setLoading(true);
  setError(null);

  try {
    const userId = authenticatedUserDetails();
    const token = getAuthenticatedUser(); // Get the authenticated user's token
    const response = await axios.get(`${backendURL}/bills/user/${userId}`, {
      headers: {
          'Authorization': `Bearer ${token}` // Adding the authorization token in headers
      }
    });
    return response.data;
  } catch (error) {
    setError(error.response ? error.response.data.message : error.message);
    return [];
  } finally {
    setLoading(false);
  }
};

/**
 * Handles the selection of a bill from the list.
 *
 * @param {Array} bills - The list of bills.
 * @param {number} billId - The ID of the bill to select.
 * @param {Function} setSelectedBill - Function to set the selected bill.
 */
export const handleBillSelection = (bills, billId, setSelectedBill) => {
  const selectedBillDetails = bills.find(bill => bill.billId === billId);
  if (selectedBillDetails) {
    setSelectedBill(selectedBillDetails); // Store the entire bill object
  }
};

/**
 * Handles the click event for scheduling a payment.
 *
 * @param {Object} selectedBill - The currently selected bill.
 * @param {Function} setCurrentView - Function to set the current view.
 */
export const handleSchedulePaymentClick = (selectedBill, setCurrentView) => {
  if (selectedBill) {
    setCurrentView('schedulePaymentForm'); // Change the view to the schedule payment form
  } else {
    alert('Please select a bill to schedule payment.');
  }
};

/**
 * Handles the click event for editing scheduled payments.
 *
 * @param {Object} selectedBill - The currently selected bill.
 * @param {Function} setCurrentView - Function to set the current view.
 */
export const handleEditSchedulePaymentClick = (selectedBill, setCurrentView) => {
  if (selectedBill) {
    setCurrentView('listOfScheduledPayments'); // Change the view to the list of scheduled payments
  } else {
    alert('Please select a bill to edit.');
  }
};
