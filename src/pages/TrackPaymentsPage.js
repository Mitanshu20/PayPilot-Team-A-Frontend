/*
 * Author: kalyan
 * Date: 10-09-2024
 */


/* 
  TrackPaymentsPage Component 
  -This the landing page for TrackPayments, This component also Manages the state for the entire track payments page.
  
  State Management:
  - currentView: Determines which component to display.
  - next: Triggers re-fetching data when settings are changed.
  - billSettings: Stores settings like bill category and date filters, passed to child components.

  Data Flow:
  - billSettings state is lifted from the BillSettingComponent to be shared across PaymentsHistoryComponent and PaymentsOverviewComponent.
  - Switches views based on the currentView state, showing either PaymentsProgressComponent, PaymentsHistoryComponent, or PaymentsOverviewComponent.

  Interaction:
  - Handles clicks to change views and applies settings for filtering through buttons in the UI.
*/
import React, { useState } from 'react';
import { Button, Container, Row, Col } from 'react-bootstrap';
import PaymentsProgressComponent from '../components/trackPaymentsComponents/PaymentsProgressComponent';
import PaymentsOverviewComponent from '../components/trackPaymentsComponents/PaymentsOverviewComponent';
import PaymentsHistoryComponent from '../components/trackPaymentsComponents/PaymentsHistoryComponent';
import BillSettingComponent from '../components/BillSettingComponent';
import NavBar from '../components/NavBar';
import Footer from '../components/index/Footer';

const TrackPaymentsPage = () => {
  const [currentView, setCurrentView] = useState(null);
  const [next, setNext] = useState(false);
  const [billSettings, setBillSettings] = useState({
    billCategory: 'All',
    fromDate: '',
    toDate: '',
  });

  const handleBack = () => setCurrentView(null);

  const getButtonVariant = (view) => {
    return currentView === view ? 'primary' : 'outline-primary';
  };

  return (
    <div>
      <NavBar />
      <Container 
        fluid
        style={{
            backgroundColor: '#E5D9F2',
            backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
            minHeight: 'calc(100vh - 100px)', // Adjust for header and footer height
            paddingTop: '150px', // Add space for fixed header
            marginTop:'70px'
        }}
        className="p-4 "        
      
      >
        <Row className="text-center">
          <Col>
            <Button
              variant={getButtonVariant('progress')}
              onClick={() => setCurrentView('progress')}
            >
              Payment Progress
            </Button>
          </Col>
          <Col>
            <Button
              variant={getButtonVariant('history')}
              onClick={() => setCurrentView('history')}
            >
              Payment History
            </Button>
          </Col>
          <Col>
            <Button
              variant={getButtonVariant('overview')}
              onClick={() => setCurrentView('overview')}
            >
              Payment Overview
            </Button>
          </Col>
        </Row>

        {/* Payment Progress View */}
        {currentView === 'progress' && (
          <Row className="mt-4">
            <Col>
              <PaymentsProgressComponent onBack={handleBack} />
            </Col>
          </Row>
        )}

        {/* Payment History or Overview with Bill Settings */}
        {(currentView === 'history' || currentView === 'overview') && (
          <Row className="mt-4">
            <Col md={4}>
              <BillSettingComponent
                billSettings={billSettings}
                setBillSettings={setBillSettings}
                next={next}
                setNext={setNext}
                currentView={currentView}
                setCurrentView={setCurrentView}
              />
            </Col>
            <Col md={8}>
              {currentView === 'history' && (
                <PaymentsHistoryComponent
                  onBack={handleBack}
                  billSettings={billSettings}
                  next={next}
                />
              )}
              {currentView === 'overview' && (
                <PaymentsOverviewComponent
                  onBack={handleBack}
                  billSettings={billSettings}
                  next={next}
                />
              )}
            </Col>
          </Row>
        )}
      </Container>
      <Footer/>
    </div>
  );
};

export default TrackPaymentsPage;
