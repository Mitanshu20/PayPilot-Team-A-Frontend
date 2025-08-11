import React from "react";
import {  useNavigate } from "react-router-dom";
import NavBar from "../components/NavBar";
import { Container, Row, Col, Carousel } from "react-bootstrap";
import { RiFileList3Line, RiFileSearchLine, RiSecurePaymentLine } from "react-icons/ri";
import Footer from "../components/index/Footer";

const HomePage = () => {
  const navigate = useNavigate();

  const goToSchedulePaymentsPage = () => {
    navigate("/schedule-payments");
  };

  const goToTrackPaymentPage = () => {
    navigate("/track-payments");
  };

  const goToManageBillsPage = () => {
    navigate("/manage-bills");
  };

  return (
    <div>
      <NavBar />
      <Container 
      //className="py-3 h-100 mt-5"
        // style={{
        //   backgroundColor: '#E5D9F2',
        //   backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))'
        // }}
        // fluid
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
        className="p-4 mt-5"       
      >
        {/* Header Section */}
        <h1 className="text-center mb-4">
          <span className="display-6">Welcome to    </span>
          {/* <br /> */}
          <span className="display-2 fw-bold " >PayPilot</span>
          <div className="bg-primary mt-2" style={{ height: '4px', width: '300px', margin: '0 auto' }}></div>
        </h1>
        {/* Grid Layout */}
        <Row className="h-75 p-2 mb-2" >
          {/* Left Column for Buttons */}
          <Col md={4} className="bg-secondary text-left d-flex flex-column justify-content-around py-5 rounded fw-bold">
            <div
              className="bg-primary text-white my-2 d-flex flex-column justify-content-between"
              style={{ borderRadius: '12px', padding: '10px', cursor: 'pointer', flex: 1 }}
              onClick={goToSchedulePaymentsPage}
            >
              <Row className="flex-grow-1">
                <Col xs={2} sm={4} className="d-flex align-items-center">
                  <RiSecurePaymentLine size={50} className="ms-3" /> {/* Icon for Schedule Payments */}
                </Col>
                <Col xs={10} sm={8} className="d-flex align-items-center">
                  <p className="my-0 me-3 fs-4 fs-md-3 fs-lg-2 fs-xl-1">Schedule Payments</p>
                </Col>
              </Row>
            </div>

            <div
              className="bg-primary text-white my-2 d-flex flex-column justify-content-between"
              style={{ borderRadius: '12px', padding: '10px', cursor: 'pointer', flex: 1 }}
              onClick={goToManageBillsPage}
            >
              <Row className="flex-grow-1">
                <Col xs={2} sm={4} className="d-flex align-items-center">
                  <RiFileList3Line size={50} className="ms-3" /> {/* Icon for Manage Bills */}
                </Col>
                <Col xs={10} sm={8} className="d-flex align-items-center">
                  <p className="my-0 me-3 fs-4 fs-md-3 fs-lg-2 fs-xl-1">Manage Bills</p>
                </Col>
              </Row>
            </div>

            <div
              className="bg-primary text-white my-2 d-flex flex-column justify-content-between"
              style={{ borderRadius: '12px', padding: '10px', cursor: 'pointer', flex: 1 }}
              onClick={goToTrackPaymentPage}
            >
              <Row className="flex-grow-1">
                <Col xs={2} sm={4} className="d-flex align-items-center">
                  <RiFileSearchLine size={50} className="ms-3" /> {/* Icon for Track Payments */}
                </Col>
                <Col xs={10} sm={8} className="d-flex align-items-center">
                  <p className="my-0 me-3 fs-4 fs-md-3 fs-lg-2 fs-xl-1">Track Payments</p>
                </Col>
              </Row>
            </div>
          </Col>
          {/* Right Column for Carousel */}
          <Col md={8} className="h-100" >
            <Carousel interval={1000} fade >
              <Carousel.Item >
                <img
                  className="d-block w-100"
                  src="/assets/payBills.jpg"
                  alt="First slide"

                />
                <Carousel.Caption>
                  <h3>schedule your Payments Easily</h3>
                  <p>you can schedule a payment for a bill and relax.</p>
                </Carousel.Caption>
              </Carousel.Item>

              <Carousel.Item >
                <img
                  className="d-block w-100"
                  src="/assets/carousel2.jpg"
                  alt="Second slide"

                />
                <Carousel.Caption>
                  <h3>Stay On Top of Bills</h3>
                  <p>Never miss a payment with timely reminders.</p>
                </Carousel.Caption>
              </Carousel.Item>

              <Carousel.Item >
                <img
                  className="d-block w-100"
                  src="/assets/carousel.jpg"
                  alt="Third slide"

                />
                <Carousel.Caption>
                  <h3>Secure and Reliable</h3>
                  <p>Your financial data is always safe with us.</p>
                </Carousel.Caption>
              </Carousel.Item>
            </Carousel>

          </Col>
        </Row>

        {/* Footer */}
        {/* <footer className="bg-info fw-bold text-dark py-3 mt-5 text-center">
          &copy; 2024 PayPilot. All rights reserved. |{" "}
          <Link to="/privacy-policy" className="text-dark">
            Privacy Policy
          </Link>
        </footer> */}
        
      </Container>
      <Footer/>
    </div>
  );
};

export default HomePage;
