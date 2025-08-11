/*
 * Author: Kalyan, Indra
 * Date: 10-09-2024
 */
import axios from 'axios'; // Importing Axios to handle HTTP requests
import { authenticatedUserDetails, getAuthenticatedUser } from './auth';
// Base API URL for the payment tracking system
const backendURL = process.env.REACT_APP_BACKEND_URL;
const API_URL = `${backendURL}/paypilot/trackPayments`;
// Service function to fetch all Payment Progress for each Bill
export const fetchPaymentProgress= async () => {
    // API endpoint to fetch payment progress for all categories
    try {
      const userId = authenticatedUserDetails();
      const token = getAuthenticatedUser(); // Get the authenticated user's token
      
      const url =  `${API_URL}/payment_progress/All`;   
        // Sending GET request to the API to retrieve the data
        const response = await axios.get(url,{
          headers: {
              'Authorization': `Bearer ${token}` // Adding the authorization token in headers
          },params:{
            userId:userId
          } 
        },);
        return response.data; // Returning the response data (Payment Progress)
    } catch (error) {
        // Throwing a specific error message in case of a failure
        throw new Error(error.response?.data?.message || 'Failed to fetch bills');
    }
}; 

/**
 * 
 * @param {billCategory} billCategory 
 * @param {fromDate} fromDate 
 * @param {toDate} toDate 
 * @returns List of payment_history according to the paramenters
 */
export const fetchPaymentHistory = async (billCategory, fromDate, toDate) => {
  // Constructing the URL dynamically based on whether 'All' or a specific category is selected
  const url = billCategory === 'All' 
    ? `${API_URL}/payment_history/All`  // Fetch history for all categories
    : `${API_URL}/payment_history?category=${billCategory}&fromDate=${fromDate}&toDate=${toDate}`; // Fetch history for a specific category
  
  try {
    const userId = authenticatedUserDetails();
    const token = getAuthenticatedUser(); // Get the authenticated user's token    
    // Sending GET request to the API to retrieve payment history
    const response = await axios.get(url, {
      headers: {
          'Authorization': `Bearer ${token}` // Adding the authorization token in headers
      },params:{
        userId:userId
      }
    });
    return response.data; // Returning the response data (payment history)
  } catch (error) {
    // Throwing a specific error message in case of a failure
    throw error.response?.data?.message || error.message;
  }
};


/**
 * 
 * @param {billCategory} billCategory 
 * @param {fromDate} fromDate 
 * @param {toDate} toDate 
 * @returns List of payment_overview according to the paramenters
 */
export const fetchPaymentOverview = async (billCategory, fromDate, toDate) => {
    // Constructing the URL dynamically based on whether 'All' or a specific category is selected
    const url = billCategory === 'All' 
      ? `${API_URL}/payment_overview/All`  // Fetch overview for all categories
      : `${API_URL}/payment_overview?category=${billCategory}&fromDate=${fromDate}&toDate=${toDate}`; // Fetch overview for a specific category
    
    try {
      const userId = authenticatedUserDetails();
      const token = getAuthenticatedUser(); // Get the authenticated user's token      
      // Sending GET request to the API to retrieve payment overview
      const response = await axios.get(url, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        },params:{
          userId:userId
        }
      });
      return response.data; // Returning the response data (payment overview)
    } catch (error) {
      // Throwing a specific error message in case of a failure
      throw error.response?.data?.message || error.message;
    }
};
