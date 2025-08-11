// src/redux/billReducer.js

const initialState = {
    billDetails: null,
    // other state properties
};

const billReducer = (state = initialState, action) => {
    switch (action.type) {
        case 'SET_BILL_DETAILS':
            return {
                ...state,
                billDetails: action.payload,
            };
        case 'UPDATE_BILL':
            return {
                ...state,
                billDetails: action.payload,
            };
        // other cases
        default:
            return state;
    }
};

export default billReducer;

export const setBillDetails = (billDetails) => ({
    type: 'SET_BILL_DETAILS',
    payload: billDetails,
});

export const updateBill = (billDetails) => ({
    type: 'UPDATE_BILL',
    payload: billDetails,
});
