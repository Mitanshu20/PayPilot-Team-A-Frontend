// src/redux/store.js

import { createStore, combineReducers } from 'redux';
import billReducer from './billReducer';

const rootReducer = combineReducers({
    bill: billReducer,
});

const store = createStore(rootReducer);

export default store;
