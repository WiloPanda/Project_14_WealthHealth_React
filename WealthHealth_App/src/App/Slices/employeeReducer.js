import { createSlice } from "@reduxjs/toolkit"
import { mockEmployees } from "@/Data/mockData";

const initialState = {
    employeesList: mockEmployees,
}

export const employeeReducer = createSlice({
    name: "Employee",
    initialState,
    reducers: {
        addEmployee: (state, action) => {
            state.employeesList.push(action.payload);
        },
    },
})

export const { addEmployee } = employeeReducer.actions;
export default employeeReducer.reducer;