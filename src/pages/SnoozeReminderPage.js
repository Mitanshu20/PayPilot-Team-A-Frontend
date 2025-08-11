// src/pages/SnoozeReminderPage.js
import React, { useState } from 'react';
import { Container, Form, Button, Alert } from 'react-bootstrap';

function SnoozeReminderPage() {
  const [reminderSettings, setReminderSettings] = useState({
    reminderFrequency: 'Monthly',
    snoozeDuration: 0,
  });

  const [settingsUpdated, setSettingsUpdated] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setReminderSettings({
      ...reminderSettings,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Update reminder settings logic here
    setSettingsUpdated(true);
  };

  return (
    <Container>
      <h2>Snooze/Manage Reminder Settings</h2>
      {settingsUpdated && (
        <Alert variant="success" className="my-4">
          Reminder settings updated successfully!
        </Alert>
      )}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="reminderFrequency">
          <Form.Label>Reminder Frequency</Form.Label>
          <Form.Control
            as="select"
            name="reminderFrequency"
            value={reminderSettings.reminderFrequency}
            onChange={handleChange}
          >
            <option>Daily</option>
            <option>Weekly</option>
            <option>Monthly</option>
          </Form.Control>
        </Form.Group>
        <Form.Group controlId="snoozeDuration">
          <Form.Label>Snooze Duration (in days)</Form.Label>
          <Form.Control
            type="number"
            name="snoozeDuration"
            value={reminderSettings.snoozeDuration}
            onChange={handleChange}
            placeholder="Enter snooze duration"
            required
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Update Settings
        </Button>
      </Form>
    </Container>
  );
}

export default SnoozeReminderPage;
