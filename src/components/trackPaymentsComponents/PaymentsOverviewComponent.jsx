/**
 * Component for modifying or canceling a scheduled payment.
 * 
 * Author: Ananya Prabhu
 * Date: 10-09-2024
 */

/*
  PaymentsOverviewComponent 
  - Displays an overview of payments filtered by the user.

  State Management:
  - paymentOverviewList: Holds the fetched overview data.

  Data Fetching:
  - fetchPaymentOverview retrieves data based on the billSettings.
  - useEffect triggers a re-fetch of data when the next flag changes.
*/

import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import { fetchPaymentOverview } from '../../service/TrackPaymentsService'; // Import the service

const PaymentsOverviewComponent = ({ onBack, billSettings, next }) => {
  const { billCategory, fromDate, toDate } = billSettings;
  const [paymentOverviewList, setPaymentOverviewList] = useState([]);

  useEffect(() => {
    // Asynchronous function to fetch payment overview data
    const fetchBillsData = async () => {
      const data = await fetchPaymentOverview(billCategory, fromDate, toDate); // Fetch data using the service
      setPaymentOverviewList(data); // Set the payment overview data
    };

    fetchBillsData(); // Call the function to fetch data
  }, [next]);

  return (
    <div className="container mt-4">
      <div className="row">
        <div className="col">
          {/* Payment Overview Table */}
          <div className="table-responsive">
            <table className="table table-striped table-bordered">
              <thead>
                <tr>
                  <th>Total Amount</th>
                  <th>Bill Name</th>
                  <th>Due Date</th>
                  <th>Overdue by</th>
                  <th>Payment Status</th>
                </tr>
              </thead>
              <tbody>
                {paymentOverviewList.map((payment, index) => (
                  <tr key={index}>
                    <td>{payment.totalAmount}</td>
                    <td>{payment.billName}</td>
                    <td>{payment.dueDate}</td>
                    <td>{payment.dueDays}</td>
                    <td className={`text-${payment.paymentStatus === "Paid" ? "success fw-bold" : "danger fw-bold"}`}>
                      {payment.paymentStatus}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Back Button */}
          <button className="btn btn-primary" onClick={onBack}>Back</button>
        </div>
      </div>
    </div>
  );
};

export default PaymentsOverviewComponent;
