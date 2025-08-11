/**
 * Component for displaying the Bills.
 * 
 * Author: Mitanshu, Shreeya, Kalyan
 * Date: 11-09-2024
 */

import React, { useState, useEffect } from 'react';
import { getAllBills, handleBillSelection, handleSchedulePaymentClick, handleEditSchedulePaymentClick } from '../service/ListOfBillsService';
// import 'bootstrap/dist/css/bootstrap.min.css';

/**
 * Component for displaying and managing a list of bills.
 * 
 * @param {Object} props - Component props.
 * @param {string} props.category - Category filter for bills.
 * @param {string} props.fromDate - Start date for filtering bills.
 * @param {string} props.toDate - End date for filtering bills.
 * @param {Object} props.selectedBill - The currently selected bill.
 * @param {Function} props.setSelectedBill - Function to update the selected bill.
 * @param {Function} props.setCurrentView - Function to update the current view.
 * @returns {JSX.Element} - Rendered component.
 */
const ListOfBillsComponent = ({ category, fromDate, toDate, selectedBill, setSelectedBill, setCurrentView }) => {
  const [bills, setBills] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Fetch bills from the server when the component mounts
  useEffect(() => {
    const fetchBills = async () => {
      const billsData = await getAllBills(setLoading, setError);
      setBills(billsData);
    };
    fetchBills();
  }, []);

  // Filter bills based on category, fromDate, and toDate
  const filteredBills = bills.filter(bill => {
    const matchesCategory = category === '' || category === 'All' || bill.billCategory === category;
    const matchesFromDate = !fromDate || new Date(bill.dueDate) >= new Date(fromDate);
    const matchesToDate = !toDate || new Date(bill.dueDate) <= new Date(toDate);
    return matchesCategory && matchesFromDate && matchesToDate;
  });
  const categoryMessage = category === 'All' ? 'Bills for all categories' : `Bills for category: ${category}`;
  return (
    <div className="container mt-4 mb-4">
      <h2 className="mb-4"><strong>List of Bills</strong></h2>

      {/* Category Message */}
      <h3><strong>{categoryMessage}</strong></h3>
      
      {/* Loading and Error States */}
      {loading && <p>Loading bills...</p>}
      {error && <div className="alert alert-danger" role="alert">Error: {error}</div>}
      
      {/* Display filtered bills or a message if no bills match the criteria */}
      {!loading && !error && filteredBills.length > 0 ? (
        <div>
          {/* Bills List */}
          {filteredBills.map(bill => (
            <div key={bill.billId} className="card mb-3">
              <div className="card-body">
                <div className="form-check">
                  <input
                    type="radio"
                    id={`bill-${bill.billId}`}
                    name="bill"
                    className="form-check-input"
                    value={bill.billId}
                    onChange={() => handleBillSelection(filteredBills, bill.billId, setSelectedBill)}
                    checked={selectedBill && selectedBill.billId === bill.billId}
                  />
                  <label htmlFor={`bill-${bill.billId}`} className="form-check-label">
                    <div><b>Bill Name: {bill.billName || 'N/A'}</b></div>
                    <div className="text-muted">Amount: {bill.amount || 'N/A'}</div>
                    <div className="text-muted">Due Date: {new Date(bill.dueDate).toLocaleDateString() || 'N/A'}</div>
                  </label>
                </div>
              </div>
            </div>
          ))}

          {/* Action Buttons */}
          <div className="mt-3">
            <button 
              className="btn btn-primary me-2" 
              onClick={() => handleSchedulePaymentClick(selectedBill, setCurrentView)}
              disabled={!selectedBill}
            >
              Schedule Payment
            </button>
            <button 
              className="btn btn-primary me-2" 
              onClick={() => handleEditSchedulePaymentClick(selectedBill, setCurrentView)}
              disabled={!selectedBill}
            >
              Edit Payment
            </button>
          </div>
        </div>
      ) : (
        <p>No bills available for the selected criteria.</p>
      )}
    </div>
  );
};



export default ListOfBillsComponent;
