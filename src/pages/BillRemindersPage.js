/**
 * BillRemindersPage Component
 * 
 * The BillRemindersPage component is responsible for displaying, managing, and handling reminders associated with a specific bill.
 * Users can view all reminders for a particular bill, add new reminders, edit existing reminders, or delete reminders. 
 * This component is part of a larger bill management system, where users can set reminders to avoid missing bill payment deadlines.
 * 
 * Upon visiting this page:
 * - The component fetches all reminders associated with the bill using an API call to the ReminderService.
 * - Users can add, edit, or delete reminders directly from the table.
 * 
 * Features:
 * - **Reminder Management**: Users can view, add, edit, or delete reminders for a bill.
 * - **Error Handling**: If there is an issue fetching or deleting reminders, appropriate error messages are displayed.
 * - **Alert messages**: Success or error messages are shown after any operation (fetch, delete, etc.).
 * - **Dynamic Rendering**: Reminders are dynamically rendered in a table, updating automatically when operations are performed.
 * 
 * React Concepts Used:
 * - **State Management**: React's `useState` hook is used to manage reminders, errors, and UI interactions.
 * - **Side Effects**: `useEffect` is used to fetch reminders when the component mounts and when the bill ID changes.
 * - **Navigation**: React Router's `useNavigate` is utilized to programmatically redirect the user to the reminder form for editing or adding reminders.
 * - **Conditional Rendering**: Alerts and error messages are conditionally rendered based on the component state.
 * 
 * Business Idea:
 * - This page is part of a bill management system, which can help users stay on top of their bills by setting reminders with various notification preferences.
 * - Monetization options could include premium features like SMS/email reminders or integration with financial tracking apps.
 * 
 * Author: Aryman Srivastava
 * Date: 25/09/2024
 */

 import NavBar from '../components/NavBar';  // Import the NavBar component for navigation
 import Footer from "../components/index/Footer";  // Import the Footer component
 import React, { useEffect, useState } from 'react';  // Import React hooks for state management
 import { Table, Button, Container, Alert } from 'react-bootstrap';  // Import Bootstrap components for UI styling
 import { useNavigate, useLocation } from 'react-router-dom';  // React Router hooks for navigation and location access
 import ReminderService from '../service/ReminderSettingsService';  // Import reminder service for API calls
 
 const BillRemindersPage = () => {
   const [reminders, setReminders] = useState([]);  // State to store fetched reminders
   const [error, setError] = useState(null);  // State to manage error messages
   const location = useLocation();  // Hook to access the passed state from the previous page
   const navigate = useNavigate();  // Hook to allow programmatic navigation between pages
   const { bill } = location.state;  // Retrieve the passed bill object from the location state
   const billId = location.state?.billId;  // Extract billId from the passed state (optional chaining to avoid undefined errors)
 
   // useEffect Hook: Fetch reminders when the component mounts or when the billId changes
   useEffect(() => {
     if (bill) {
       fetchRemindersByBillId(bill.billId);  // If a valid bill exists, fetch reminders associated with the billId
     }
   }, [bill.billId]);  // Dependency array ensures the effect runs when billId changes
 
   /**
    * Fetch reminders associated with a specific bill ID
    * 
    * @param {number} id - The ID of the bill to fetch reminders for
    */
   const fetchRemindersByBillId = async (id) => {
     try {
       const data = await ReminderService.fetchReminderByBillId(id);  // Call the ReminderService to fetch reminders by billId
       setReminders(data);  // Update the reminders state with fetched data
       setError(null);  // Clear any existing error message
     } catch (error) {
       setError('No reminders for the bill. Add a reminder');  // Display error message if no reminders are found
     }
   };
 
   /**
    * Handle editing of a reminder
    * 
    * @param {object} reminder - The reminder object to be edited
    */
   const handleEditReminder = (reminder) => {
     // Navigate to the ReminderForm page, passing the selected reminder as state
     navigate('/reminder', { state: { reminder } });
   };
 
   /**
    * Handle deletion of a reminder
    * 
    * @param {object} reminder - The reminder object to be deleted
    */
   const handleDeleteReminder = async (reminder) => {
     try {
       await ReminderService.deleteReminder(reminder.reminderId);  // Call ReminderService to delete the reminder by reminderId
       setError(null);  // Clear any existing error
       window.location.reload();  // Reload the page to refresh the reminder list after deletion
     } catch (error) {
       setError('Reminder could not be deleted due to an error');  // Display error message if deletion fails
     }
   };
 
   return (
     <div>
       {/* Renders the navigation bar */}
       <NavBar />
 
       <Container className="py-5 mt-5"
        fluid
        style={{
        backgroundColor: '#E5D9F2',
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
        minHeight: 'calc(100vh - 100px)', // Adjust for header and footer height
        paddingTop: '100px', // Add space for fixed header
       }}>
         <h2>Reminders for Bill ID: {billId}</h2>
 
         {/* Show error alert if any */}
         {error && <Alert variant="danger">{error}</Alert>}
 
         {/* Table displaying the list of reminders */}
         <Table striped bordered hover>
           <thead>
             <tr>
               <th>Reminder ID</th>
               <th>Frequency</th>
               <th>Start Date</th>
               <th>Custom Message</th>
               <th>Notification Preference</th>
               <th colspan="2">Actions</th>
             </tr>
           </thead>
           <tbody>
             {reminders.length > 0 ? (
               // Map over the reminders array to display each reminder in a table row
               reminders.map((reminder) => (
                 <tr key={reminder.reminderId}>
                   <td>{reminder.reminderId}</td>
                   <td>{reminder.reminderFrequency}</td>
                   <td>{new Date(reminder.reminderStartDate).toLocaleDateString()}</td>
                   <td>{reminder.customMessage}</td>
                   <td>{reminder.notificationPref}</td>
                   <td>
                     {/* Button to edit the reminder */}
                     <Button variant="primary" onClick={() => handleEditReminder(reminder)}>
                       Edit
                     </Button>
                   </td>
                   <td>
                     {/* Button to delete the reminder */}
                     <Button variant="primary" onClick={() => handleDeleteReminder(reminder)}>
                       Delete
                     </Button>
                   </td>
                 </tr>
               ))
             ) : (
               // If no reminders are found, display a message in the table
               <tr>
                 <td colSpan="6">No reminders found for this bill.</td>
               </tr>
             )}
           </tbody>
         </Table>
 
         {/* Button to add a new reminder */}
         <Button 
           variant="primary" 
           onClick={() => handleEditReminder(
             { 
               reminderId: '',  // Empty reminderId for a new reminder
               reminderFrequency: '',  // Empty frequency
               reminderStartDate: '',  // Empty start date
               customMessage: '',  // Empty message
               notificationPref: 'Push',  // Default notification preference
               bill: bill  // Associate the new reminder with the current bill
             }
           )}
         >
           Add Reminder
         </Button>
       </Container>
 
       {/* Renders the footer */}
       <Footer />
     </div>
   );
 };
 
 export default BillRemindersPage;