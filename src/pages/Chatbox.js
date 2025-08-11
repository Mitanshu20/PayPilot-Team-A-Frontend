// src/pages/Chatbox.js
import React from 'react';
import { Form, Button } from 'react-bootstrap';

function Chatbox({ show, handleClose}) {
  if (!show) return null; // Don't render the chatbox if it's not visible

  return (
    <div
      className="border rounded shadow p-3"
      style={{
        position: 'absolute',
        bottom: '70px', // Adjust based on button size and spacing
        right: '20px',
        width: '300px',
        zIndex: 1000,  // Make sure it's above other content
        backgroundColor: 'white',  // Chatbox background
      }}
    >
      <h5>Chat Support</h5>
      <Form>
        <Form.Group controlId="formBasicEmail">
          <Form.Label>Email address</Form.Label>
          <Form.Control type="email" placeholder="Enter email" />
        </Form.Group>

        <Form.Group controlId="formBasicMessage">
          <Form.Label>Message</Form.Label>
          <Form.Control as="textarea" rows={3} placeholder="Type your message here" />
        </Form.Group>

        <div className="d-flex justify-content-between mt-2">
          <Button variant="secondary" onClick={handleClose}>Close</Button>
          <Button variant="primary" onClick={() => alert('Message sent!')}>
            Send
          </Button>
        </div>
      </Form>
    </div>
  );
}

export default Chatbox;
