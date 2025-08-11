import React from 'react';
import { Container, Row, Col, Image } from 'react-bootstrap';
import { Link } from 'react-router-dom';

const LandingContent = () => {
    return (
        <Container
            fluid
            style={{
                backgroundColor: '#E5D9F2',
                backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
                minHeight: 'calc(100vh - 100px)', // Adjust for header and footer height
                paddingTop: '100px', // Add space for fixed header
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between'
            }}
            className="p-4"
        >
            {/* Hero Section */}
            <Row className="my-5 align-items-center">
                <Col md={6} className="text-md-start">
                    <h1 style={{ fontSize: '3.5rem', color: '#6f2da8', fontWeight: 'bold', fontFamily: 'cursive' }}>
                        Welcome to PayPilot
                    </h1>
                    <p style={{ fontSize: '1.2rem', margin: '20px 0', color: '#4b0082' }}>
                        Manage all your payments efficiently in one place. Secure, fast, and easy to use.
                    </p>
                    <Link to="/signup" className="btn btn-primary me-2 mb-2" style={{ backgroundColor: '#6f2da8', border: 'none' }}>
                        Get Started
                    </Link>
                    <Link to="/login" className="btn btn-outline-primary mb-2">
                        Log In
                    </Link>
                </Col>
                <Col md={6}>
                    <Image
                        src="/assets/paymentmanagment.png"
                        alt="Payment Management"
                        fluid
                        rounded
                    />
                </Col>
            </Row>

            {/* Features Section */}
            <Row className="text-center my-5">
                <h2 className="mb-4" style={{ fontSize: '2.5rem', color: '#6f2da8', fontFamily: 'cursive' }}>
                    Why Choose PayPilot?
                </h2>
                <Col md={4} className="p-3">
                        <Image
                            src="/assets/securepayment.png"
                            alt="Security"
                            className="mb-3"
                            fluid
                            style={{ maxHeight: '80px' }}
                        />
                        <h5 style={{ fontSize: '1.3rem', color: '#4b0082' }}>Secure Transactions</h5>
                    <p>We prioritize the safety of your data with top-notch security protocols.</p>
                </Col>
                <Col md={4} className="p-3">
                        <Image
                            src="/assets/efficient.png"
                            alt="Efficiency"
                            className="mb-3"
                            fluid
                            style={{ maxHeight: '80px' }}
                        />
                        <h5 style={{ fontSize: '1.3rem', color: '#4b0082' }}>Efficient Payment Management</h5>
                    <p>Track and manage all your payments in real time with an easy-to-use interface.</p>
                </Col>
                <Col md={4} className="p-3">
                        <Image
                            src="/assets/billpay.png"
                            alt="Bill Payments"
                            className="mb-3"
                            fluid
                            style={{ maxHeight: '80px' }}
                        />
                        <h5 style={{ fontSize: '1.3rem', color: '#4b0082' }}>Easy Bill Payments</h5>
                    <p>Pay all your bills effortlessly through our platform, saving time and reducing hassle.</p>
                </Col>
            </Row>

            {/* Call to Action */}
            <Row className="text-center my-5">
                <Col>
                    <h3 style={{ fontSize: '2rem', color: '#6f2da8', fontFamily: 'cursive' }}>
                        Ready to take control of your payments?
                    </h3>
                    <Link to="/signup" className="btn btn-primary mt-3" style={{ backgroundColor: '#6f2da8', border: 'none' }}>
                        Sign Up Now
                    </Link>
                </Col>
            </Row>
        </Container>
    );
};

export default LandingContent;
