import axios from 'axios';
import { authenticatedUserDetails, getAuthenticatedUser } from './auth';


let backendUrl = process.env.REACT_APP_BACKEND_URL;
const ReminderService = {
  /**
   * Fetch all reminders.
   * Business Logic: This method retrieves all reminders that have been set by users. 
   * Useful for displaying a list of reminders in a dashboard or management UI.
   */
  fetchAllReminders: async () => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
      const userId = authenticatedUserDetails();
      const response = await axios.get(`${backendUrl}/reminders/list`, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        },
        params:{
          userId:userId,
        }
      }); // GET request to fetch all reminders
      return response.data; // Return the list of reminders
    } catch (error) {
      console.error('Error fetching reminders', error); // Log error if request fails
      throw error; // Propagate the error for handling in the UI or calling function
    }
  },

  /**
   * Fetch a specific reminder by its ID.
   * Business Logic: This is typically used when a user wants to view or modify details of a specific reminder.
   * It checks the existence of a reminder before proceeding with update or delete operations.
   * 
   * @param {string} reminderId - The ID of the reminder to fetch.
   */
  fetchReminderById: async (reminderId) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
         
      const response = await axios.get(`${backendUrl}/reminders/details/${reminderId}`, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      }); // GET request to fetch reminder details by reminderId
      return response.data; // Return the reminder data for display or edit
    } catch (error) {
      console.error('Error fetching reminder', error); // Log error if request fails
      throw error; // Propagate the error for handling
    }
  },

  /**
   * Fetch a reminder by a related bill ID.
   * Business Logic: This allows users to check if a bill already has an associated reminder.
   * Useful for preventing the creation of duplicate reminders for the same bill.
   * 
   * @param {string} billId - The ID of the bill related to the reminder.
   */
  fetchReminderByBillId: async (billId) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
         
      const response = await axios.get(`${backendUrl}/reminders/search/${billId}`, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      }); // GET request to search for reminders associated with a bill
      return response.data; // Return the reminder linked to the bill for display
    } catch (error) {
      console.error('Error fetching reminder by Bill ID', error); // Log error if request fails
      throw error; // Propagate the error for handling
    }
  },
//   fetchReminderByBillId: async (billId) => {
//     try {
//         const response = await axios.get(`${API_URL}/search/${billId}`);
//         return response.data; // Return the array directly
//     } catch (error) {
//         console.error('Error fetching reminder by Bill ID', error);
//         throw error;
//     }
// },
  /**
   * Fetch bill details by its ID.
   * Business Logic: This is used when associating a reminder with a bill.
   * The application needs to ensure that a valid bill exists before creating a reminder for it.
   * 
   * @param {string} billId - The ID of the bill to fetch.
   */
  fetchBillById: async (billId) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
         
      const response = await axios.get(`${backendUrl}/bills/${billId}`, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      }); // GET request to fetch bill details by billId
      return response.data; // Return the bill data to confirm its existence
    } catch (error) {
      console.error('Error fetching bill', error); // Log error if request fails
      throw error; // Propagate the error for handling
    }
  },

  /**
   * Create a new reminder.
   * Business Logic: This is responsible for creating a new reminder in the system.
   * The reminder must be linked to a valid bill, and all necessary fields (e.g., frequency, notification preference) must be provided.
   * 
   * @param {object} reminderData - The data required to create a reminder.
   */
  createReminder: async (reminderData) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
         
      const response = await axios.post(`${backendUrl}/reminders/add`, reminderData, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      }); // POST request to create a new reminder
      return response.data; // Return the newly created reminder data for display or confirmation
    } catch (error) {
      console.error('Error creating reminder', error); // Log error if request fails
      throw error; // Propagate the error for handling
    }
  },

  /**
   * Update an existing reminder by its ID.
   * Business Logic: This is responsible for updating a reminder. It first ensures that the reminder exists (using fetchReminderById).
   * The system allows users to change attributes like frequency, start date, or notification preferences.
   * 
   * @param {string} reminderId - The ID of the reminder to update.
   * @param {object} reminderData - The updated data for the reminder.
   */
  updateReminder: async (reminderId, reminderData) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token
         
      const response = await axios.put(`${backendUrl}/reminders/update/${reminderId}`, reminderData, {
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      }); // PUT request to update a reminder by reminderId
      return response.data; // Return the updated reminder data for display or confirmation
    } catch (error) {
      console.error('Error updating reminder', error); // Log error if request fails
      throw error; // Propagate the error for handling
    }
  },
  deleteReminder: async (reminderId) => {
    try {
      const token = getAuthenticatedUser(); // Get the authenticated user's token

      const response = await axios.delete(`${backendUrl}/reminders/delete/${reminderId}`,{
        headers: {
            'Authorization': `Bearer ${token}` // Adding the authorization token in headers
        }
      });
      return response.data;
    } catch (error) {
      console.error('Error deleting reminder', error);
      throw error;
    }
  }

};

export default ReminderService;
