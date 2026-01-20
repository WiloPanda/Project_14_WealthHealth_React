import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import TableEmployees from '@/Components/TableEmployees';
import GlobalFilter from '@/Components/GlobalFilter';
import { employeeSelector } from '@/App/Selector/employeeSelector';

const CurrentEmployees = () => {
    const [searchText, setSearchText] = useState('');
    const { employeesList } = useSelector(employeeSelector);

    return (
        <section className="current-employees">
            <h1 className="HRnet-title">HRnet</h1>
            <h2 className="HRnet-title">Current Employees</h2>
            <GlobalFilter onFilter={setSearchText} />
            <TableEmployees searchText={searchText} data={employeesList} />
        </section>
    );
}

export default CurrentEmployees;