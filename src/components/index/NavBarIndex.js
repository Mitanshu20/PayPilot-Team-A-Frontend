import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const NavigationBar = () => {
  return (
    <Navbar expand="lg" className="p-2 fixed-top bg-white">
      <Container className="mb-0" fluid>
        {/* Brand/Logo */}
        <Navbar.Brand
          as={Link}
          to="/"
          className="fw-bold"
          style={{ fontSize: '32px', color: '#6f2da8', fontFamily: 'cursive' }}
        >
          PayPilot
        </Navbar.Brand>

        {/* Toggler for collapse */}
        <Navbar.Toggle aria-controls="navbar-content" />

        {/* Collapsible navbar */}
        <Navbar.Collapse id="navbar-content">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/login" className="d-flex align-items-center h-auto">
              Login
            </Nav.Link>
            <Nav.Link as={Link} to="/signup" className="d-flex align-items-center">
              Register
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavigationBar;
