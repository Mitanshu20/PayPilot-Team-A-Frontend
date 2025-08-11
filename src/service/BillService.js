/**
 * The BillService module provides functions to interact with the bill management API.
 * It includes functions to add, update, delete, and fetch bills.
 * 
 * @author Ayush Madan
 * @date 15-09-2024
 */

import axios from 'axios';
import { authenticatedUserDetails,getAuthenticatedUser } from './auth';
const backendURL = process.env.REACT_APP_BACKEND_URL+'/bills';

// const BASE_URL = 'http://localhost:3004/bills';
// const userId = "user123";

/**
 * Adds a new bill.
 * 
 * @param {Object} bill - The bill object to be added.
 * @returns {Object} The added bill data.
 * @throws Will throw an error if the request fails.
 */
async function addBill(bill) {
    try {
        const userId = authenticatedUserDetails();
        const token = getAuthenticatedUser();
        const response = await axios.post(`${backendURL}/${userId}/create`, bill,{
            headers:{
                'Authorization': `Bearer ${token}` 
            }
        });
        if (response.status === 201) {
            return response.data;
        } else {
            throw new Error(`Failed to add bill: ${response.status}`);
        }
    } catch (error) {
        console.error('Error adding bill:', error);
    }
}

/**
 * Updates an existing bill.
 * 
 * @param {number} billId - The ID of the bill to be updated.
 * @param {Object} bill - The updated bill object.
 * @returns {Object} The updated bill data.
 * @throws Will throw an error if the bill is not found or the request fails.
 */
async function updateBill(billId, bill) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.put(`${backendURL}/${billId}`, JSON.stringify(bill), {
            headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}` 

            }
        });
        
        if (response.status === 200) {
            console.log('Bill updated successfully:', response.data);
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Bill with ID ${billId} not found.`);
        } else {
            throw new Error(`Failed to update bill: ${response.status}`);
        }
    } catch (error) {
        console.error('Error updating bill:', error);
    }
}

/**
 * Deletes a bill.
 * 
 * @param {number} billId - The ID of the bill to be deleted.
 * @returns {Object} The response data.
 * @throws Will throw an error if the bill is not found or the request fails.
 */
async function deleteBill(billId) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.delete(`${backendURL}/${billId}`,{
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Bill with ID ${billId} not found.`);
        } else {
            throw new Error(`Failed to delete bill: ${response.status}`);
        }
    } catch (error) {
        console.error('Error deleting bill:', error);
    }
}

/**
 * Gets a bill by ID.
 * 
 * @param {number} billId - The ID of the bill to be retrieved.
 * @returns {Object} The bill data.
 * @throws Will throw an error if the bill is not found or the request fails.
 */
async function getBillById(billId) {
    try {
        const token = getAuthenticatedUser();
        const response = await axios.get(`${backendURL}/${billId}`,{
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else if (response.status === 404) {
            throw new Error(`Bill with ID ${billId} not found.`);
        } else {
            throw new Error(`Failed to fetch bill: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching bill by ID:', error);
    }
}

/**
 * Gets all bills.
 * 
 * @returns {Array} The list of all bills.
 * @throws Will throw an error if the request fails.
 */
async function getAllBillsForUser() {
    try {
        const userId = authenticatedUserDetails();
        const token = getAuthenticatedUser();
        const response = await axios.get(`${backendURL}/user/${userId}`,{
            headers: {
                'Authorization': `Bearer ${token}` // Adding the authorization token in headers
            }
        });
        if (response.status === 200) {
            return response.data;
        } else {
            throw new Error(`Failed to fetch bills: ${response.status}`);
        }
    } catch (error) {
        console.error('Error fetching all bills:', error);
    }
}


export {
    addBill,
    updateBill,
    deleteBill,
    getBillById,
    getAllBillsForUser
};