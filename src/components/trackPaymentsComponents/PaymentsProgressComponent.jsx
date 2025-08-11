/*
 * Author: Indra
 * Date: 10-09-2024
 */
/* 
  PaymentsProgressComponent 
  - Displays the progress of payments and allows filtering by category or bill name.
  State Management:
  - selectedCategory, searchTerm: Used for filtering the displayed bills.
  - billsData, filteredBillsData: Store the list of all bills and the filtered list, respectively.

  Data Fetching:
  - fetchPaymentProgress is used to get the data, and it is filtered based on selectedCategory or searchTerm.
  - Local state is used for filtering, with no external dependencies beyond the initial data fetch.
*/


import React, { useState, useEffect } from 'react';
import { fetchPaymentProgress } from '../../service/TrackPaymentsService'; 

const PaymentsProgressComponent = ({onBack}) => {
    // State variables to manage component data
    const [selectedCategory, setSelectedCategory] = useState('All');  // Selected bill category
    const [searchTerm, setSearchTerm] = useState('');                 // Search term for filtering bills
    const [billsData, setBillsData] = useState([]);                   // Stores fetched bills data
    const [filteredBillsData, setFilteredBillsData] = useState([]);   // Stores filtered bills data
    const [loading, setLoading] = useState(true);                      // Loading state
    const [error, setError] = useState(null);                          // Error message
    const [categories, setCategories] = useState(['All']);             // Bill categories

    // Fetch bills data when component mounts
    useEffect(() => {
        const fetchBillsData = async () => {
            try {
                const data = await fetchPaymentProgress();  // Fetch data from the service
                setBillsData(data);                        // Set bills data
                setFilteredBillsData(data);                // Set filtered data to show all initially
                setLoading(false);                         // Data fetched, set loading to false

                // Extract unique categories from fetched data
                const uniqueCategories = Array.from(new Set(data.map(bill => bill.billCategory)));
                setCategories(['All', ...uniqueCategories]); // Update categories state

            } catch (error) {
                // Handle errors during data fetching
                setError(error.message || 'Something went wrong');
                setLoading(false); // Stop loading on error
            }
        };

        fetchBillsData(); // Call fetch function on component mount
    }, []);

    // Filter bills based on selected category
    useEffect(() => {
        if (selectedCategory === 'All') {
            setFilteredBillsData(billsData);  // Show all bills if 'All' is selected
        } else {
            const filteredBills = billsData.filter(bill => bill.billCategory === selectedCategory);
            setFilteredBillsData(filteredBills); // Filter bills by selected category
        }
    }, [selectedCategory, billsData]); // Re-run when selectedCategory or billsData changes

    // Further filter bills based on search term
    const filteredBills = filteredBillsData.filter(bill =>
        bill.billName.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Display loading state if data is still being fetched
    if (loading) {
        return <div>Loading...</div>;
    }

    // Display error message if an error occurred
    if (error) {
        return <div>Error: {error}</div>;
    }

    return (
        <div className="container mt-4">
            <div className="row mb-3">
                <div className="col-md-4">
                    <label htmlFor="category" className="form-label fw-bold">Bill Category :</label>
                    <select
                        id="category"
                        className="form-select border border-dark"
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                    >
                        {categories.map((category, index) => (
                            <option key={index} value={category}>{category}</option>
                        ))}
                    </select>
                </div>

                <div className="col-md-4 offset-md-3">
                    <label htmlFor="search" className="form-label fw-bold">Bill Name :</label>
                    <input
                        type="text"
                        id="search"
                        className="form-control border border-dark mb-4"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        placeholder="Search bills..."
                    />
                </div>
            </div>

            <table className="table table-striped">
                <thead>
                    <tr>
                        <th>Amount Due</th>
                        <th>Total Amount</th>
                        <th>Bill Name</th>
                        <th>Due Date</th>
                        <th>Due days</th>
                        <th>Category</th>
                        <th>Payment Progress</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredBills.map((bill, index) => {
                        let progressColor;
                        if (bill.amountDue === bill.totalAmount && bill.amountDue > 0) {
                            progressColor = 'bg-danger'; // Fully overdue
                        } else if (bill.amountDue < bill.totalAmount && bill.amountDue > 0) {
                            progressColor = 'bg-primary'; // Partial payment
                        } else if (bill.amountDue <= 0) {
                            progressColor = 'bg-success'; // Fully paid
                        }

                        // Calculate payment progress width
                        const totalAmount = Number(bill.totalAmount); 
                        const amountDue = Number(bill.amountDue);
                        const floatingValue = (totalAmount - amountDue) / totalAmount;
                        const widthPercentage = floatingValue * 100;
                        const clampedWidth = Math.max(0, Math.min(widthPercentage, 100));
                        const finalWidth = clampedWidth === 0 ? 100 : clampedWidth;

                        return (
                            <tr key={index}>
                                <td>{bill.amountDue}</td>
                                <td>{bill.totalAmount}</td>
                                <td>{bill.billName}</td>
                                <td>{bill.dueDate}</td>
                                <td>{bill.overdueDays} days</td>
                                <td>{bill.billCategory}</td>
                                <td>
                                    <div className="progress" style={{ height: '8px' }}>  {/* Set height for progress bar */}
                                        <div
                                            className={`progress-bar ${progressColor}`}
                                            role="progressbar"
                                            style={{ width: `${finalWidth}%` }}
                                        ></div>
                                    </div>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <button className="btn btn-primary md-3 col-md-1 offset-md-5 mb-5 mt-3" onClick={onBack}>Back</button>
        </div>
    );
};

export default PaymentsProgressComponent; 
