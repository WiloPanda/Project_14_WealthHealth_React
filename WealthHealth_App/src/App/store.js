import { configureStore } from '@reduxjs/toolkit';
import employeeReducer from '@/App/Slices/employeeReducer';

export const store = configureStore({
    reducer: {
        Employee: employeeReducer,
    },
});