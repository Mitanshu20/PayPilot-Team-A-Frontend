/**
 * NavBar - Component for rendering the navigation bar with user options and notifications.
 * 
 * Author: Harish A
 * Date Created: 10-09-2024
 * 
 * This component displays a navigation bar with links for notifications and user profile,
 * including a logout option. It uses Bootstrap for styling and React Router for navigation.
 */

import React from 'react';
import { Navbar, Nav, Container, Dropdown } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { FaUser } from 'react-icons/fa';
import { authenticatedUserDetails, logout } from '../service/auth';
import Notifications from './Notifications';

const NavBar = () => {
  // Retrieve authenticated user details, typically from context or API
  const username = authenticatedUserDetails();

  const navigate = useNavigate();
  
  // Handles user logout and redirects to the login page
  const handleLogout = () => {
    logout(); // Logs out the user by clearing session data
    navigate('/'); // Redirects to login page after logout
  };

  const handleEdit = ()=>{
    navigate('/profile');
  }

  return (
    <Navbar  expand="lg" className='p-2 fixed-top bg-white'>
      <Container className='mb-0' fluid>
        {/* Brand/Logo */}
        <Navbar.Brand 
          as={Link} 
          to="/" 
          className="fw-bold" 
          style={{ fontSize: '32px', color: '#6f2da8', fontFamily: 'cursive' }}
        >
          PayPilot
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="navbar-content" />
        {/* Right aligned items */}
        <Navbar.Collapse id="navbar-content">

        <Nav className="ms-auto d-flex al">
          {/* Notifications Link */}
         
          <Notifications/>
          {/* Profile Dropdown Menu */}
          <Dropdown align="end">
            <Dropdown.Toggle variant="link" id="dropdown-profile" className="d-flex align-items-center">
              <FaUser className="me-2 text-dark" />
              Profile
            </Dropdown.Toggle>

            <Dropdown.Menu>
              <Dropdown.ItemText>
                Username: <strong>{username}</strong> {/* Displays the authenticated username */}
              </Dropdown.ItemText>
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleEdit}>View</Dropdown.Item> {/* Logout option */}
              <Dropdown.Divider />
              <Dropdown.Item onClick={handleLogout}>Logout</Dropdown.Item> {/* Logout option */}
            </Dropdown.Menu>
          </Dropdown>
        </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
