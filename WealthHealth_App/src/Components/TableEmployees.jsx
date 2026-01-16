import React, { useState } from 'react';
import { Table, Select } from 'antd';

const columns = [
    { title: 'First Name', dataIndex: 'firstName', key: 'firstName', sorter: (a, b) => a.firstName.localeCompare(b.firstName) },
    { title: 'Last Name', dataIndex: 'lastName', key: 'lastName', sorter: (a, b) => a.lastName.localeCompare(b.lastName) },
    { title: 'Start Date', dataIndex: 'startDate', key: 'startDate', sorter: (a, b) => new Date(a.startDate) - new Date(b.startDate) },
    { title: 'Department', dataIndex: 'department', key: 'department', sorter: (a, b) => a.department.localeCompare(b.department) },
    { title: 'Date of Birth', dataIndex: 'dateOfBirth', key: 'dateOfBirth', sorter: (a, b) => new Date(a.dateOfBirth) - new Date(b.dateOfBirth) },
    { title: 'Street', dataIndex: 'street', key: 'street' },
    { title: 'City', dataIndex: 'city', key: 'city', sorter: (a, b) => a.city.localeCompare(b.city) },
    { title: 'State', dataIndex: 'state', key: 'state', sorter: (a, b) => a.state.localeCompare(b.state) },
    { title: 'Zip Code', dataIndex: 'zipCode', key: 'zipCode', sorter: (a, b) => a.zipCode - b.zipCode },
];

const TableEmployees = ({ searchText, data }) => {
    const [pageSize, setPageSize] = useState(10);
    const [currentPage, setCurrentPage] = useState(1);

    const filteredData = data.filter((employee) => {
        if (!searchText) return true;
        return Object.keys(employee).some((key) => {
            const value = employee[key];
            if (value == null) return false;
            return String(value).toLowerCase().includes(searchText.toLowerCase());
        });
    });

    const handleTableChange = (pagination) => {
        setCurrentPage(pagination.current);
    };

    return (

        <div className="table-container">
            <div className="table-footer">
                <div className="entries-selector">
                    <span>Show </span>
                    <Select
                        defaultValue={10}
                        onChange={(value) => {
                            setPageSize(value);
                            setCurrentPage(1);
                        }}
                        options={[
                            { value: 10, label: '10' },
                            { value: 25, label: '25' },
                            { value: 50, label: '50' },
                            { value: 100, label: '100' },
                        ]}
                    />
                    <span> entries</span>
                </div>
            </div>
            <Table
                columns={columns}
                dataSource={filteredData}
                pagination={{
                    current: currentPage,
                    pageSize: pageSize,
                    showSizeChanger: false,
                    showTotal: (total, range) => `Showing ${range[0]} to ${range[1]} of ${total} entries`,
                    onChange: (page) => setCurrentPage(page),
                    placement: ['topCenter'],
                }}
                onChange={handleTableChange}
            />
        </div>
    );
};

export default TableEmployees;