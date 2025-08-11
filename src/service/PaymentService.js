/**
 * The PaymentService module provides functions to interact with the payment management API.
 * It includes functions to add, update, delete, and fetch payments.
 * 
 * @author Ayush Madan
 * @date 14-09-2024
 */

import axios from 'axios';
import { getAuthenticatedUser } from './auth';

const backendURL = process.env.REACT_APP_BACKEND_URL+'/paypilot/payments';

/**
 * Creates a new payment.
 * 
 * @param {number} billId - The ID of the bill.
 * @param {Object} payment - The payment object to be created.
 * @returns {Object} The created payment data.
 * @throws Will throw an error if the request fails.
 */
async function createPayment(billId, payment) {
    try {
        const token = getAuthenticatedUser(); 
        const response = await axios.post(`${backendURL}/${billId}/create`, payment, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.status === 201) {
            return response.data;
        } else {
            throw new Error(`Failed to create payment: ${response.status}`);
        }
    } catch (error) {
        console.error('Error creating payment:', error);
    }
}

/**
 * Updates an existing payment.
 * 
 * @param {string} paymentId - The ID of the payment to be updated.
 * @param {Object} payment - The updated payment object.
 * @returns {Object} The updated payment data.
 * @throws Will throw an error if the payment is not found or the request fails.
 */
async function updatePayment(paymentId, payment) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.put(`${backendURL}/update/${paymentId}`, payment, {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Payment with ID ${paymentId} not found.`);
        } else {
            throw new Error(`Failed to update payment: ${response.status}`);
        }
    } catch (error) {
        console.error('Error updating payment:', error);
    }
}

/**
 * Deletes a payment by its ID.
 * 
 * @param {string} paymentId - The ID of the payment to be deleted.
 * @returns {Object} The response data.
 * @throws Will throw an error if the payment is not found or the request fails.
 */
async function deletePayment(paymentId) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.delete(`${backendURL}/delete/${paymentId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error(`Failed to delete payment: ${response.status}`);
        }
    } catch (error) {
        console.error('Error deleting payment:', error);
    }
}

/**
 * Gets a payment by ID.
 * 
 * @param {string} paymentId - The ID of the payment to be retrieved.
 * @returns {Object} The payment data.
 * @throws Will throw an error if the payment is not found or the request fails.
 */
async function getPaymentById(paymentId) {
    try {
        const token = getAuthenticatedUser(); 
        const response = await axios.get(`${backendURL}/get/${paymentId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Payment with ID ${paymentId} not found.`);
        } else {
            throw new Error(`Failed to fetch payment: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching payment by ID:', error);
    }
}

/**
 * Gets payments associated with a specific bill.
 * 
 * @param {number} billId - The ID of the bill.
 * @returns {Array} The list of payments for the specified bill.
 * @throws Will throw an error if the request fails.
 */
async function getPaymentsByBillId(billId) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.get(`${backendURL}/getByBill/${billId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Payment associated with Bill ID ${billId} not found.`);
        } else {
            throw new Error(`Failed to fetch payments for bill ID ${billId}: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching payments by bill ID:', error);
    }
}

/**
 * Gets payments by category and date range.
 * 
 * @param {string} category - The category of the payments.
 * @param {string} fromDate - The start date of the range (ISO format).
 * @param {string} toDate - The end date of the range (ISO format).
 * @returns {Array} The list of payments matching the given category and date range.
 * @throws Will throw an error if the request fails.
 */
async function getPaymentsByCategoryAndDateRange(category, fromDate, toDate) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.get(`${backendURL}/getByCategoryAndDateRange`, {
            params: { category, fromDate, toDate },
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error(`Failed to fetch payments by category and date range: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching payments by category and date range:', error);
    }
}

export {
    createPayment,
    updatePayment,
    deletePayment,
    getPaymentById,
    getPaymentsByBillId,
    getPaymentsByCategoryAndDateRange
};