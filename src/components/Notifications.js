/**
 * Notifications Component
 * 
 * Displays notifications related to reminders for bills. Users can snooze or remove notifications.
 * 
 * Fetches reminders and bills data on component mount, filters and maps reminders to create notifications
 * based on their frequency and the current date. Provides functionality to snooze reminders by one day
 * and remove notifications from the list.
 * 
 * 
 * @author Dimple Singhvi, Esha Thakur
 * @date 2024-09-11
 */

 import React, { useState, useEffect } from 'react';
 import { Badge, Dropdown, DropdownButton, Button } from 'react-bootstrap';
 import moment from 'moment';
 import ReminderService from '../service/ReminderSettingsService'; // Import the ReminderService
 import { snoozeReminder } from '../service/BillManagerService'; // Import the snoozeReminder service
 import { getAllBillsForUser } from '../service/BillService'; // Import the BillService
 import { FaBell } from 'react-icons/fa';
 
 function Notifications() {
   const [notifications, setNotifications] = useState([]); // State to store notifications
   const [selectedNotificationId, setSelectedNotificationId] = useState(null); // State to track the selected notification
 
   useEffect(() => {
     const fetchData = async () => {
       try {
         // Fetch all reminders using ReminderService
         const reminders = await ReminderService.fetchAllReminders();
 
         // Fetch all bills using BillService
         const fetchedBills = await getAllBillsForUser();
         const currentDate = moment(); // Get the current date
 
         // Filter and map reminders to create notifications
         const notificationsWithBills = reminders
          .filter(reminder => {
            const reminderStartDate = moment(reminder.reminderStartDate);

            // Check if reminderFrequency exists, if not, skip this reminder
            if (!reminder.reminderFrequency) {
              console.warn(`Missing reminderFrequency for reminder ID: ${reminder.reminderId}`);
              return false;
            }

            const frequency = reminder.reminderFrequency.toLowerCase();
            const bill = fetchedBills.find(b => b.billId === reminder.bill.billId);

            // Check if bill exists, is not paid, and is not overdue
            if (!bill || bill.paymentStatus === 'paid' || currentDate.isAfter(moment(bill.dueDate))) {
              return false;
            }

            // Check if the current date meets the reminder frequency criteria
            if (frequency === 'daily') {
              return currentDate.isSameOrAfter(reminderStartDate, 'day');
            } else if (frequency === 'weekly') {
              return currentDate.isoWeekday() === reminderStartDate.isoWeekday() && currentDate.isSameOrAfter(reminderStartDate, 'day');
            } else if (frequency === 'monthly') {
              return currentDate.date() === reminderStartDate.date() && currentDate.isSameOrAfter(reminderStartDate, 'day');
            }

            return false;
          })
          .map(reminder => ({
            id: reminder.reminderId,
            message: reminder.customMessage || "No message provided",
            billName: (reminder.bill && reminder.bill.billName) || "Unknown Bill",
            frequency: reminder.reminderFrequency,
            startDate: reminder.reminderStartDate,
          }));

 
         setNotifications(notificationsWithBills); // Update the state with the filtered notifications
       } catch (error) {
         console.error("Error fetching data:", error); // Log any errors that occur during data fetching
       }
     };
 
     fetchData(); // Fetch data when the component mounts
   }, []); // Empty dependency array means this effect runs only once after the initial render
 
   const handleSnooze = async (notification) => {
     try {
 
       // const token = getAuthenticatedUser(); // Get the authenticated user's token
       //   const userId = authenticatedUserDetails(); // Get authenticated user details
 
       const currentDate = moment(); // Get the current date
       const reminderStartDate = moment(notification.startDate); // Get the current reminder start date
 
       // Check if the current date is after the reminder start date
       const newStartDate = currentDate.isAfter(reminderStartDate)
         ? currentDate.add(0, 'days')  // Snooze to the next day relative to today
         : reminderStartDate.add(0, 'days'); // If not, add one day to the original reminder start date
 
       // Format newStartDate to yyyy-MM-dd format
       const formattedNewStartDate = newStartDate.format('YYYY-MM-DD');
 
       // Call the snoozeReminder service to snooze the reminder
       const response = await snoozeReminder(notification.id, formattedNewStartDate);
 
       // // Call the snoozeReminder service to snooze the reminder
       // const response = await snoozeReminder(notification.id, dateFormatSnoozeDate);
 
       if (response) {
         // Update the notifications list with the new start date
         setNotifications(prevNotifications =>
           prevNotifications.map(n =>
             n.id === notification.id
               ? { ...n, startDate: newStartDate.format('YYYY-MM-DD') } // Keep the string format for display purposes
               : n
           )
         );
       } else {
         console.error("Unexpected response from snoozeReminder API.");
       }
     } catch (error) {
       console.error("Error snoozing the reminder:", error);
     }
   };
 
 
   const handleRemove = (id) => {
     // Remove the notification with the given id from the state
     setNotifications(prevNotifications =>
       prevNotifications.filter(notification => notification.id !== id)
     );
     setSelectedNotificationId(null); // Deselect any selected notification
   };
 
   const handleClick = (id, e) => {
     e.stopPropagation(); // Prevent event propagation
     // Toggle selection of the notification
     setSelectedNotificationId(prevId => prevId === id ? null : id);
   };
 
   return (
     // <Nav>
     <div>
       <DropdownButton
         variant="link"
         id="notifications-dropdown"
         title={
           <>
             <FaBell className='me-2 text-danger' /> Notifications ({notifications.length})
           </>
         }
         align="end"  // Align dropdown to the right to avoid overflow on smaller screens
         drop="down"  // Ensure the dropdown opens downward
         autoClose="outside"  // Close the dropdown when clicking outside
         menuRole="menu"
       >
 
         {notifications.length === 0 ? (
           <Dropdown.Item>No new notifications</Dropdown.Item> // Message when no notifications are available
         ) : (
           notifications.map(notification => (
             <Dropdown.Item
               key={notification.id}
               onClick={(e) => handleClick(notification.id, e)} // Handle click to select/deselect notification
               style={{
                 backgroundColor: selectedNotificationId === notification.id ? '#ced4da' : 'white',  // A bit darker background when selected
                 color: selectedNotificationId === notification.id ? 'black' : 'black',  // Keep text color dark
               }}
               onMouseEnter={(e) => {
                 e.currentTarget.style.backgroundColor = '#adb5bd';  // Darker gray on hover
                 e.currentTarget.style.color = 'black';  // Text remains dark
               }}
               onMouseLeave={(e) => {
                 e.currentTarget.style.backgroundColor = selectedNotificationId === notification.id ? '#ced4da' : 'white';  // Restore background color
                 e.currentTarget.style.color = 'black';  // Keep text color dark
               }}
             >
               <div style={{ display: 'flex', alignItems: 'center' }}>
                 <Badge pill bg="info" className="me-2">
                   {notification.billName}
                 </Badge>
                 <div style={{ flex: 1 }}>{notification.message}</div>
                 {selectedNotificationId === notification.id && (
                   <>
                     <Button
                       variant="secondary"
                       size="sm"
                       onClick={() => handleSnooze(notification)} // Handle snooze action
                       style={{ marginLeft: 'auto', marginRight: '10px' }}
                     >
                       Snooze
                     </Button>
                     <Button
                       variant="danger"
                       size="sm"
                       onClick={() => handleRemove(notification.id)} // Handle remove action
                     >
                       Remove
                     </Button>
                   </>
                 )}
               </div>
             </Dropdown.Item>
           ))
         )}
       </DropdownButton>
     </div>
     // /* </Nav> */
   );
 }
 
 export default Notifications;