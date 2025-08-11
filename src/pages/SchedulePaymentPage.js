/*
 * Author:Mitanshu, shreeya,kalyan
 * Date: 10-09-2024
 */

import React, { useState } from "react";
import ListOfBillsComponent from "../components/ListOfBillsComponent";
import SchedulePaymentComponent from "../components/schedulePaymentsComponents/SchedulePaymentComponent";
import BillSettingComponent from "../components/BillSettingComponent";
import NavBar from "../components/NavBar";
import ListOfScheduledPaymentsComponent from "../components/ListOfScheduledPaymentsComponents";
import Footer from "../components/index/Footer";
import { Container } from "react-bootstrap";

const SchedulePaymentPage = () => {
  const [next, setNext] = useState(false);
  const [billSettings, setBillSettings] = useState({
    billCategory: "All",
    fromDate: "",
    toDate: "",
  });
  const [selectedBill, setSelectedBill] = useState(null);
  const [currentView, setCurrentView] = useState('billList');

  return (
    <div>
     <NavBar />      
      <Container
        fluid
        style={{
        backgroundColor: '#E5D9F2',
        backgroundImage: 'linear-gradient(rgba(255, 255, 255, 0.2), rgba(255, 255, 255, 0.2))',
        minHeight: 'calc(100vh - 55px)', // Adjust for header and footer height
        paddingTop: '100px', // Add space for fixed header
       }}    
    >
      <div className="row"      >
        <div className="col-md-4">
          <BillSettingComponent
            billSettings={billSettings}
            setBillSettings={setBillSettings}
            next={next}
            setNext={setNext}
            currentView={currentView}
            setCurrentView={setCurrentView}
          />
          {/* <button className="btn btn-primary mt-3" onClick={() => { setSubmit(true); setCurrentView('billList') }}>
            Next
          </button> */}
        </div>

        <div className="col-md-8">
          {currentView === 'billList' &&
            billSettings.billCategory &&
            billSettings.fromDate &&
            billSettings.toDate && (
              <ListOfBillsComponent
                next={next}
                category={billSettings.billCategory}
                fromDate={billSettings.fromDate}
                toDate={billSettings.toDate}
                setCurrentView={setCurrentView}
                selectedBill={selectedBill}
                setSelectedBill={setSelectedBill}
              />
            )}

          {currentView === 'schedulePaymentForm' && (
            <SchedulePaymentComponent billSettings={billSettings} selectedBill={selectedBill} />
          )}

          {currentView === 'listOfScheduledPayments' && (
            <ListOfScheduledPaymentsComponent selectedBill={selectedBill} />
          )}
        </div>
      </div>
      
    </Container>
    <Footer/>    
    </div>
  );
};

export default SchedulePaymentPage;
