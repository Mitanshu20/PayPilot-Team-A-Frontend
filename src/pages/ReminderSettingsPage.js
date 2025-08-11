/**
 * ReminderForm Component
 * 
 * The ReminderForm component is responsible for creating, updating, and fetching reminders in a bill management system. 
 * Users can enter reminder details, select notification preferences, and link a reminder to a specific bill. This 
 * component allows users to manage their reminders by providing functionality for both adding new reminders and 
 * updating existing ones.
 * 
 * Upon loading this component:
 * - If the component receives a reminder from another component via the location state (i.e., when editing a reminder), 
 *   it populates the form with the reminder details and enables edit mode.
 * - It fetches all existing reminders using an API call to the ReminderService, so users can see a list of reminders.
 * - The user can fill in the form fields and either submit a new reminder or update an existing one based on the form mode.
 * 
 * Features:
 * - **Form for Creating/Editing Reminders**: Users can create new reminders or edit existing ones. 
 * - **Fetch Reminder by ID**: Users can fetch a specific reminder by entering its ID and clicking "Fetch Reminder."
 * - **Validation**: Form validation ensures that required fields are filled out, and the start date is not in the past.
 * - **Error Handling**: If there is an issue with fetching reminders, submitting the form, or invalid data, appropriate 
 *   error messages are displayed to the user.
 * - **Dynamic Rendering**: The reminder list is dynamically rendered in a table format, which updates after creating, 
 *   editing, or deleting reminders.
 * 
 * React Concepts Used:
 * - **State Management**: React’s `useState` is used to manage the state of the reminder form, reminders list, errors, 
 *   success messages, and form mode (edit vs. create).
 * - **Side Effects**: The `useEffect` hook is utilized to fetch reminders on component mount, and to handle changes in 
 *   the location state when navigating between reminders.
 * - **Navigation**: React Router's `useLocation` and `useNavigate` are employed for handling state passed between routes 
 *   and programmatically navigating to different pages.
 * - **Form Handling**: The `handleChange` function dynamically updates form fields based on user input, while `handleSubmit` 
 *   handles form submission for both creating and updating reminders.
 * 
 * Business Idea:
 * - This component forms a crucial part of a bill management system, helping users avoid missing payment deadlines by setting reminders.
 * - Additional monetization opportunities could be explored by offering premium features like enhanced notification 
 *   preferences (e.g., SMS or email notifications), bill history tracking, or integration with financial tools for budgeting.
 * 
 * Author: Aryman Srivastava
 * Date: 25/09/2024
 */


 import React, { useState, useEffect } from 'react';
 import { Form, Button, Container, Table, Alert } from 'react-bootstrap';
 import { useLocation, useNavigate } from 'react-router-dom';
 import ReminderService from '../service/ReminderSettingsService'; // Import the service for handling reminders
 import NavBar from '../components/NavBar'; // Import the navigation bar component
 import Footer from "../components/index/Footer"; // Import the footer component
 
 // Main component to handle creating, updating, and listing reminders
 const ReminderForm = () => {
   const location = useLocation(); // Hook to access passed state (e.g., bill data) from another route/component
   const navigate = useNavigate(); // Hook to navigate programmatically between routes
 
   // Define the initial state for a reminder form
   const [reminder, setReminder] = useState({
     reminderId: '',
     reminderFrequency: '',
     reminderStartDate: '',
     customMessage: '',
     notificationPref: 'Push', // Default notification preference
     billId: '', // Bill ID to link with the reminder
   });
 
   const [reminders, setReminders] = useState([]); // State to store all reminders fetched from the server
   const [bill, setBill] = useState(null); // State to store bill details linked to a reminder
   const [isEditing, setIsEditing] = useState(false); // State to toggle between creating and editing mode
   const [error, setError] = useState(null); // State to store any error messages
   const [message, setMessage] = useState(null); // State to store success messages
 
   // useEffect hook to handle component side-effects such as fetching data on load
   useEffect(() => {
     fetchAllReminders(); // Fetch all reminders when the component loads
 
     // Check if a reminder is passed from another component via the location state (useful for editing)
     if (location.state && location.state.reminder) {
       const passedReminder = location.state.reminder;
       
       // Check if the passed reminder has an ID, indicating edit mode
       if (passedReminder.reminderId) {
         setIsEditing(true); // Enable edit mode
       } else {
         setIsEditing(false); // Disable edit mode
       }
       
       // Set the passed reminder to the local state
       setReminder(passedReminder); 
 
       // Update the reminder state to include the bill ID if available
       setReminder((prevState) => ({
         ...prevState,
         billId: passedReminder.bill.billId, 
       }));
 
       // Fetch the bill details by its ID and set it in state
       const passedBill = fetchBillById(passedReminder.bill.billId); 
       setBill(passedBill); // Set the fetched bill in state
     }
   }, [location.state]); // Dependency on location.state ensures the effect runs whenever location changes
 
   // Handle form input changes and update the state accordingly
   const handleChange = (e) => {
     const { name, value } = e.target;
     setReminder({
       ...reminder,
       [name]: value, // Dynamically update the state property based on the input field's name
     });
 
     // If billId is being changed, fetch the bill details
     if (value !== '' && name === 'billId') {
       fetchBillById(value); 
     }
   };
 
   // Reset the form fields to their default values
   const resetForm = () => {
     setReminder({
       reminderId: '',
       reminderFrequency: '',
       reminderStartDate: '',
       customMessage: '',
       notificationPref: '',
       billId: '', // Clear bill ID in the form
     });
     setBill(null); // Clear bill data
     setIsEditing(false); // Exit edit mode
   };
 
   // Fetch all reminders from the server and update the state
   const fetchAllReminders = async () => {
     try {
       const data = await ReminderService.fetchAllReminders(); // Fetch all reminders using the ReminderService
       setReminders(data); // Store the fetched reminders in the state
     } catch (error) {
       setError('Error fetching reminders'); // Handle any errors during fetching
     }
   };
 
   // Fetch a reminder by its reminderId, invoked when the "Fetch Reminder" button is clicked
   const fetchReminderById = async (e) => {
     e.preventDefault(); // Prevent form submission behavior
     try {
       const data = await ReminderService.fetchReminderById(reminder.reminderId); // Fetch a specific reminder
       setReminder({
         reminderId: data.reminderId,
         reminderFrequency: data.reminderFrequency,
         reminderStartDate: data.reminderStartDate,
         customMessage: data.customMessage,
         notificationPref: data.notificationPref,
         billId: data.bill?.billId || 0, // Set the billId or default to 0
       });
       setBill(data.bill); // Store the bill details in the state
       setIsEditing(true); // Switch to edit mode
     } catch (error) {
       setError('Reminder not found'); // Handle errors such as reminder not found
     }
   };
 
   // Fetch bill details by the billId
   const fetchBillById = async (billId) => {
     try {
       const data = await ReminderService.fetchBillById(billId); // Fetch bill details by ID
       setBill(data); // Store the fetched bill in the state
       setError(''); // Clear any previous errors
     } catch (error) {
       setBill(null); // Reset bill state if not found
       setError('Bill not found'); // Handle errors such as bill not found
     }
   };
 
   // Handle form submission for either creating a new reminder or updating an existing one
   const handleSubmit = async (e) => {
     e.preventDefault(); // Prevent the default form submission behavior
 
     // Prepare reminder data for submission
     const reminderData = {
       ...reminder,
       bill: bill, // Attach bill details to the reminder
     };
 
     try {
       if (isEditing) {
         await ReminderService.updateReminder(reminderData.reminderId, reminderData); // Update the existing reminder
         setMessage('Reminder updated successfully'); // Success message for update
       } else {
         await ReminderService.createReminder(reminderData); // Create a new reminder
         setMessage('Reminder created successfully'); // Success message for creation
       }
       fetchAllReminders(); // Refresh the reminders list after submitting
       resetForm(); // Reset the form after successful submission
     } catch (error) {
       setError('Cannot submit the reminder.'); // Handle submission errors
     }
   };
 
   return (
     <div>
       <NavBar /> {/* Render the navigation bar */}
       <Container className="py-5 mt-5"
         fluid
         style={{
         backgroundColor: '#E5D9F2',
         backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
         minHeight: 'calc(1vh - 100px)', // Adjust for header and footer height
         paddingTop: '100px', // Add space for fixed header
        }}>
         <h2>{isEditing ? 'Update Reminder Settings' : 'Create Reminder Settings'}</h2>
         <Form onSubmit={handleSubmit}>
           {/* Reminder ID Input */}
           <Form.Group className="mb-3">
             <Form.Label>Reminder ID</Form.Label>
             <Form.Control
               type="text"
               name="reminderId"
               value={reminder.reminderId}
               onChange={handleChange}
               placeholder="Enter Reminder ID"
             />
           </Form.Group>
 
           {/* Fetch Reminder Button */}
           <Button variant="secondary" onClick={fetchReminderById}>
             Fetch Reminder
           </Button>
 
           {/* Reminder Frequency Dropdown */}
           <Form.Group className="mb-3 mt-3">
             <Form.Label>Reminder Frequency</Form.Label>
             <Form.Control
               as="select"
               name="reminderFrequency"
               value={reminder.reminderFrequency}
               onChange={handleChange}
               required
             >
               <option value="" disabled>Select frequency</option>
               <option value="Daily">Daily</option>
               <option value="Weekly">Weekly</option>
               <option value="Monthly">Monthly</option>
             </Form.Control>
           </Form.Group>
 
           {/* Start Date Input */}
           <Form.Group className="mb-3">
             <Form.Label>Start Date</Form.Label>
             <Form.Control
               type="date"
               name="reminderStartDate"
               value={reminder.reminderStartDate}
               onChange={(e) => {
                 const selectedDate = new Date(e.target.value);
                 const currentDate = new Date();
                 // Validate that the start date is not in the past
                 if (selectedDate < currentDate) {
                   setError('The start date cannot be in the past. Please select a valid date.');
                   return;
                 }
                 setError(null);
                 handleChange(e); // Update the state if the date is valid
               }}
               required
             />
           </Form.Group>
 
           {/* Custom Message Input */}
           <Form.Group className="mb-3">
             <Form.Label>Custom Message</Form.Label>
             <Form.Control
               type="text"
               name="customMessage"
               value={reminder.customMessage}
               onChange={handleChange}
               placeholder="Enter custom message"
             />
           </Form.Group>
 
           {/* Notification Preference Dropdown */}
           <Form.Group className="mb-3">
             <Form.Label>Notification Preference</Form.Label>
             <Form.Control
               as="select"
               name="notificationPref"
               value={reminder.notificationPref}
               onChange={handleChange}
               required
             >
               <option value="" disabled>Select preference</option>
               <option value="Push">Push</option>
             </Form.Control>
           </Form.Group>
 
           {/* Bill ID Input */}
           <Form.Group className="mb-3">
             <Form.Label>Bill ID</Form.Label>
             <Form.Control
               type="text"
               name="billId"
               value={reminder.billId}
               onChange={handleChange}
               placeholder="Enter Bill ID"
               required
             />
           </Form.Group>
 
           {/* Submit Button */}
           <Button variant="primary" className="mt-3" type="submit">
             {isEditing ? 'Update Reminder' : 'Create Reminder'}
           </Button>
 
           {/* Error and Success Messages */}
           {error && <Alert variant="danger" className="mt-3">{error}</Alert>}
           {message && <Alert variant="success" className="mt-3">{message}</Alert>}
         </Form>
         
         {/* List of Reminders */}
         <Table striped bordered hover className="mt-5">
           <thead>
             <tr>
               <th>Reminder ID</th>
               <th>Frequency</th>
               <th>Start Date</th>
               <th>Custom Message</th>
               <th>Notification Preference</th>
               <th>Bill ID</th>
             </tr>
           </thead>
           <tbody>
             {reminders.map((reminder) => (
               <tr key={reminder.reminderId}>
                 <td>{reminder.reminderId}</td>
                 <td>{reminder.reminderFrequency}</td>
                 <td>{new Date(reminder.reminderStartDate).toLocaleDateString()}</td>
                 <td>{reminder.customMessage}</td>
                 <td>{reminder.notificationPref}</td>
                 <td>{reminder.bill?.billId || 'N/A'}</td>
               </tr>
             ))}
           </tbody>
         </Table>
       </Container>
       <Footer /> {/* Render the footer */}
     </div>
   );
 };
 
 export default ReminderForm;