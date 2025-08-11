// src/pages/ManageBillsPage.js
import React from 'react';
import { Container, Button, Row, Col, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import NavBar from '../components/NavBar';
import Footer from '../components/index/Footer';

function ManageBillsPage() {
  return (

    <div>
      <NavBar/>
     <Container className="py-5 mt-5"
        fluid
        style={{
        backgroundColor: '#E5D9F2',
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
        minHeight: 'calc(100vh - 100px)', // Adjust for header and footer height
        paddingTop: '100px', // Add space for fixed header
       }}     
    >
      <h2 className="text-center mb-5">Manage Bills</h2>
      
      {/* Buttons Section */}
      <Row className="g-4 justify-content-center">
        <Col xs={12} md={6} lg={3}>
          <Card className="text-center border-0 shadow-sm rounded">
            <Card.Body>
              <Card.Title className="h5">Add Bill</Card.Title>
              <Card.Text className="text-muted mb-4">
                Quickly add a new bill to stay on top of your payments.
              </Card.Text>
              <Link to="/add-bill">
                <Button variant="primary" className="w-100">
                  Add Bill
                </Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <Card className="text-center border-0 shadow-sm rounded">
            <Card.Body>
              <Card.Title className="h5">Upcoming Bill</Card.Title>
              <Card.Text className="text-muted mb-4">
                View all your upcoming bills and set reminders.
              </Card.Text>
              <Link to="/upcoming-bill">
                <Button variant="success" className="w-100">
                  Upcoming Bill
                </Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <Card className="text-center border-0 shadow-sm rounded">
            <Card.Body>
              <Card.Title className="h5">Overdue Bill</Card.Title>
              <Card.Text className="text-muted mb-4">
                Check and manage overdue bills to avoid late fees.
              </Card.Text>
              <Link to="/overdue-bill">
                <Button variant="danger" className="w-100">
                  Overdue Bill
                </Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
        <Col xs={12} md={6} lg={3}>
          <Card className="text-center border-0 shadow-sm rounded">
            <Card.Body>
              <Card.Title className="h5">Bills Overview</Card.Title>
              <Card.Text className="text-muted mb-4">
                Get a complete overview of your bill payments at a glance.
              </Card.Text>
              <Link to="/bill-overview">
                <Button variant="warning" className="w-100">
                  Bills Overview
                </Button>
              </Link>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
    <Footer/>
    </div>
  );
}

export default ManageBillsPage;
