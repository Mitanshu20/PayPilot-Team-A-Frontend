/**
 * The BillManagerService module provides functions to interact with the bill management API.
 * It includes functions to add, update, delete, and fetch bills, as well as mark bills as paid and snooze bills.
 * 
 * @author Ayush Madan
 * @date 15-09-2024
 */

import axios from "axios";
import { authenticatedUserDetails, getAuthenticatedUser } from "./auth";

// let url = "http://localhost:8085/billManager";
let url = process.env.REACT_APP_BACKEND_URL+'/billManager'
// const userId = "user123";


/**
 * Fetches the bill overview.
 * 
 * @returns {Object} The bill overview data.
 * @throws Will log an error if the request fails.
 */
async function getBillOverview() {
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token
        const userId = authenticatedUserDetails();
        const response = await axios.get(`${url}/overview?userId=${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
          });
        if (response.status === 204) {
            return null; // Return null if no bills found
        } else if (response.status === 200) {
            return response.data; // Return the bill overview data if bills are found
        } else {
            throw new Error("Unexpected response status from API");
        }
    } catch (error) {
        console.error('Error in getBillOverview:', error);
    }
}

/**
 * Fetches the overdue bills.
 * 
 * @returns {Object} The overdue bills data.
 * @throws Will log an error if the request fails.
 */
async function getOverdueBills() {
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token
        const userId = authenticatedUserDetails(); 
        const response = await axios.get(`${url}/overdue?userId=${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
          });
        if (response.status === 204) {
            return null; // Return null if no overdue bills found
        } else if (response.status === 200) {
            return response.data; // Return the overdue bills data if bills are found
        } else {
            throw new Error("Unexpected response status from API");
        }
    } catch (error) {
        console.error('Error in getOverdueBills:', error);
    }
}

/**
 * Fetches the upcoming bills.
 * 
 * @returns {Object} The upcoming bills data.
 * @throws Will log an error if the request fails.
 */
async function getUpcomingBills() {
    try {
        const userId = authenticatedUserDetails();
        const token = getAuthenticatedUser(); // Get the authenticated user's token
            
        const response = await axios.get(`${url}/upcoming?userId=${userId}`, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
          });
        if (response.status === 204) {
            return null; // Return null if no upcoming bills found
        } else if (response.status === 200) {
            return response.data; // Return the upcoming bills data if bills are found
        } else {
            throw new Error("Unexpected response status from API");
        }
    } catch (error) {
        console.error('Error in getUpcomingBills:', error);
    }
}

/**
 * Marks a bill as paid.
 * 
 * @param {number} billId - The ID of the bill to be marked as paid.
 * @returns {string} The response message from the API.
 * @throws Will log an error if the request fails or the response is unexpected.
 */
async function markBillAsPaid(billId) {
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token
             
        const response = await axios.put(`${url}/markAsPaid?id=${billId}`, {}, { // null indicates no request body
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });

        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error(response.data);
        }
    } catch (error) {
        console.error('Error in markBillAsPaid:', error);
    }
}

/**
 * Snoozes a reminder by updating its start date.
 * 
 * @param {number} reminderId - The ID of the reminder to be snoozed.
 * @param {string} currentDate - The current start date of the reminder.
 * @returns {string} The response message from the API.
 * @throws Will log an error if the request fails or the response is unexpected.
 */
async function snoozeReminder(reminderId, currentDate) {
    try {
        const token = getAuthenticatedUser(); // Get the authenticated user's token
        const userId = authenticatedUserDetails(); // Get authenticated user details
             
        
        const response = await axios.put(`${url}/snoozeReminder?currentDate=${currentDate}&id=${reminderId}`, {}, {
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 400) {
            throw new Error(response.data);
        } else {
            throw new Error("Unexpected response status from API");
        }
    } catch (error) {
        console.error("Error in snoozeReminder:", error);
    }
}

export {
    getBillOverview,
    getOverdueBills,
    getUpcomingBills,
    markBillAsPaid,
    snoozeReminder
}
