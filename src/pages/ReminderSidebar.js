import React, { useState, useEffect } from 'react';
import { Card, Form, Button, Alert, ListGroup, Modal } from 'react-bootstrap';
import ReminderService from '../service/ReminderSettingsService';
import './ReminderSidebar.css';

/**
 * ReminderSidebar Component
 * 
 * Author: Anshul
 * Date: 2024-09-24
 * 
 * This component allows users to manage reminders associated with a specific bill.
 * It includes functionality to add, edit, delete, and display reminders. Users can set
 * reminder frequencies, start dates, custom messages, and notification preferences.
 * 
 * Props:
 * - formData: Initial form data for reminders
 * - billDetails: Details of the bill to which reminders are associated
 * - onClose: Callback function to close the sidebar
 * - onSubmit: Callback function to be executed after a reminder is submitted
 * - error: Error message to display in the component
 */

function ReminderSidebar({ formData, billDetails, onClose, onSubmit, error }) {
    const [localFormData, setLocalFormData] = useState(formData); // State for form data
    const [reminders, setReminders] = useState([]); // State for storing reminders
    const [editMode, setEditMode] = useState(false); // State for edit mode toggle
    const [selectedReminder, setSelectedReminder] = useState(null); // State for the selected reminder
    const [isSubmitting, setIsSubmitting] = useState(false); // State to track submission status
    const [showFormModal, setShowFormModal] = useState(false); // State to show/hide form modal
    const [showDeleteModal, setShowDeleteModal] = useState(false); // State to show/hide delete modal
    const [reminderToDelete, setReminderToDelete] = useState(null); // State to store the reminder ID to delete
    const [error2, setError2] = useState(null); // State for error messages related to form validation

    // Fetch reminders when the bill ID changes
    useEffect(() => {
        fetchReminders();
    }, [billDetails.billId]);

    // Function to fetch reminders from the service
    const fetchReminders = async () => {
        try {
            const response = await ReminderService.fetchReminderByBillId(billDetails.billId);
            setReminders(Array.isArray(response) ? response : []); // Set reminders from the response
        } catch (error) {
            console.error('Error fetching reminders:', error); // Log error if fetching fails
        }
    };

    // Handle input changes in the form
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setLocalFormData({
            ...localFormData,
            [name]: type === 'checkbox' ? checked : value, // Update state based on input type
        });
    };

    // Handle form submission for adding or editing a reminder
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (isSubmitting) return; // Prevent multiple submissions

        setIsSubmitting(true); // Set submitting state to true

        // Construct the reminder object from form data
        const reminderObject = {
            reminderId: localFormData.reminderId || null,
            reminderFrequency: localFormData.reminderFrequency || '',
            reminderStartDate: localFormData.reminderDate || '',
            customMessage: localFormData.reminderNotes || '',
            notificationPref: localFormData.notificationPref || '',
            bill: billDetails
        };

        try {
            // Check if in edit mode to either update or create a reminder
            if (editMode) {
                await ReminderService.updateReminder(localFormData.reminderId, reminderObject);
            } else {
                const existingReminder = reminders.find(reminder => reminder.reminderId === reminderObject.reminderId);
                if (!existingReminder) {
                    await ReminderService.createReminder(reminderObject); // Create new reminder
                } else {
                    console.warn('Reminder with this ID already exists'); // Warn if reminder ID already exists
                    return;
                }
            }

            fetchReminders(); // Refresh the reminders list after submission
            setLocalFormData({}); // Clear form data
            setEditMode(false); // Reset edit mode
            setShowFormModal(false); // Close the form modal
            onSubmit(); // Call the onSubmit callback
        } catch (error) {
            console.error('Error saving reminder:', error); // Log any errors that occur during submission
        } finally {
            setIsSubmitting(false); // Reset submitting state
        }
    };

    // Handle editing an existing reminder
    const handleEdit = (reminder) => {
        setLocalFormData({
            ...reminder,
            reminderDate: reminder.reminderStartDate,
            reminderNotes: reminder.customMessage,
            notificationPref: reminder.notificationPref
        });
        setEditMode(true); // Enable edit mode
        setSelectedReminder(reminder); // Set the selected reminder for editing
        setShowFormModal(true); // Show the form modal
    };

    // Handle deletion of a reminder
    const handleDelete = (id) => {
        setReminderToDelete(id); // Store the ID of the reminder to delete
        setShowDeleteModal(true); // Show delete confirmation modal
    };

    // Confirm deletion of the selected reminder
    const confirmDelete = async () => {
        try {
            await ReminderService.deleteReminder(reminderToDelete); // Delete the reminder
            fetchReminders(); // Refresh the reminders list after deletion
            setShowDeleteModal(false); // Close the delete modal
        } catch (error) {
            console.error('Error deleting reminder:', error); // Log error if deletion fails
        }
    };

    // Handle closing the form modal
    const handleCloseFormModal = () => {
        setShowFormModal(false); // Close the modal
        setEditMode(false); // Reset edit mode
        setLocalFormData({}); // Clear form data
    };

    // Handle displaying the form for adding a new reminder
    const handleAddReminder = () => {
        setLocalFormData({}); // Clear form data
        setEditMode(false); // Reset edit mode
        setShowFormModal(true); // Show the form modal
    };

    return (
        <div className="reminder-sidebar">
            {/* Add Reminder Button triggers the Form Modal */}
            <Card>
                <Card.Header as="h4">Reminder Settings</Card.Header>
                <Card.Body>
                    <Button variant="primary" onClick={handleAddReminder}>
                        Add Reminder
                    </Button>
                </Card.Body>
            </Card>

            {/* Form Modal for Add/Edit Reminder */}
            <Modal show={showFormModal} onHide={handleCloseFormModal}>
                <Modal.Header closeButton>
                    <Modal.Title>{editMode ? 'Edit Reminder' : 'Add Reminder'}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3 mt-3">
                            <Form.Label>Reminder Frequency</Form.Label>
                            <Form.Control
                                as="select"
                                name="reminderFrequency"
                                value={localFormData.reminderFrequency}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select frequency</option>
                                <option value="Daily">Daily</option>
                                <option value="Weekly">Weekly</option>
                                <option value="Monthly">Monthly</option>
                            </Form.Control>
                        </Form.Group>
                        <Form.Group controlId="reminderStartDate">
                            <Form.Label>Reminder Start Date</Form.Label>
                            <Form.Control
                                type="date"
                                name="reminderDate"
                                value={localFormData.reminderDate || ''}
                                onChange={(e) => {
                                    const selectedDate = new Date(e.target.value);
                                    const currentDate = new Date();
                                    // Validate that the start date is not in the past
                                    if (selectedDate < currentDate) {
                                        setError2('The start date cannot be in the past. Please select a valid date.');
                                        return; // Stop further processing if date is invalid
                                    }
                                    setError2(null); // Reset error state if date is valid
                                    handleChange(e); // Proceed with state update if valid
                                }}
                                required
                            />
                            {error2 && <Alert variant="danger" className="mt-3">{error2}</Alert>} {/* Display error message if exists */}
                        </Form.Group>
                        <Form.Group controlId="customMessage">
                            <Form.Label>Custom Message</Form.Label>
                            <Form.Control
                                as="textarea"
                                name="reminderNotes"
                                value={localFormData.reminderNotes || ''}
                                onChange={handleChange}
                                rows={3}
                            />
                        </Form.Group>
                        <Form.Group className="mb-3">
                            <Form.Label>Notification Preference</Form.Label>
                            <Form.Control
                                as="select"
                                name="notificationPref"
                                value={localFormData.notificationPref}
                                onChange={handleChange}
                                required
                            >
                                <option value="" disabled>Select preference</option>
                                <option value="Push">Push</option>
                            </Form.Control>
                        </Form.Group>
                        {error && <Alert variant="danger">{error}</Alert>} {/* Display general error message if exists */}
                        <Button type="submit" variant="primary" disabled={isSubmitting}>
                            {editMode ? 'Update Reminder' : 'Save Reminder'}
                        </Button>
                    </Form>
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleCloseFormModal}>
                        Close
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Delete Confirmation Modal */}
            <Modal show={showDeleteModal} onHide={() => setShowDeleteModal(false)}>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Deletion</Modal.Title>
                </Modal.Header>
                <Modal.Body>Are you sure you want to delete this reminder?</Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDeleteModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={confirmDelete}>
                        Delete
                    </Button>
                </Modal.Footer>
            </Modal>

            {/* Display List of Reminders */}
            <Card>
                <Card.Header as="h4">Existing Reminders</Card.Header>
                <Card.Body>
                    <ListGroup>
                        {Array.isArray(reminders) && reminders.map(reminder => (
                            <ListGroup.Item key={reminder.reminderId} style={{ color: '#000000' }}>
                                <h5 className="primary">{billDetails.billName}</h5>
                                <p className="">Date: {reminder.reminderStartDate}</p>
                                <p className="">Comment: {reminder.customMessage}</p>
                                <Button
                                    variant="warning"
                                    onClick={() => handleEdit(reminder)}
                                    className="mr-2"
                                >
                                    Edit
                                </Button>
                                <Button
                                    variant="danger"
                                    onClick={() => handleDelete(reminder.reminderId)}
                                >
                                    Delete
                                </Button>
                            </ListGroup.Item>
                        ))}
                    </ListGroup>
                </Card.Body>
            </Card>
        </div>
    );
}

export default ReminderSidebar;
