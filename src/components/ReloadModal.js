/**
 * ReloadModal - A modal component to notify the user when their session has expired.
 *
 * Author: Harish A
 * Date Created: 09-09-2024
 *
 * This component displays a modal to inform the user that their session has expired and they
 * need to log in again. It handles closing the modal and redirecting the user to the login page.
 *
 * Props:
 * @param {function} setShowModal - Function to control the visibility of the modal from the parent component.
 */

import React from 'react';
import { Button, Modal } from 'react-bootstrap'; // Modal and Button components from React-Bootstrap
import { logout } from '../service/auth'; // Import the logout function

/**
 * ReloadModal - A functional component to display the session expiration modal.
 *
 * This modal is triggered when the user's session has expired, providing a message and an option
 * to acknowledge the expiration. The modal is visible based on the `show` prop, and the `setShowModal`
 * prop is used to close the modal and handle user logout.
 *
 * @param {function} setShowModal - Callback function to control the visibility of the modal.
 * @returns {JSX.Element} - The modal component.
 */
const ReloadModal = ({ setShowModal }) => {
  // Handle modal close and user logout
  const handleClose = () => {
    setShowModal(false); // Close the modal
    logout(); // Log out the user
    window.location.reload(); // Redirect to the login page
  };

  return (
    <Modal show={true} onHide={handleClose}>
      {/* Modal Header: Includes a close button and a title */}
      <Modal.Header closeButton>
        <Modal.Title>Session Expired</Modal.Title>
      </Modal.Header>

      {/* Modal Body: Message to inform the user about session expiration */}
      <Modal.Body>Your session has expired. Please log in again to continue.</Modal.Body>

      {/* Modal Footer: Contains a single button to close the modal */}
      <Modal.Footer>
        <Button variant="primary" onClick={handleClose}>
          OK
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default ReloadModal;
