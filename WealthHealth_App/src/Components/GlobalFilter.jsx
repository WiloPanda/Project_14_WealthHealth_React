import React from 'react';
import { Input } from 'antd';

const GlobalFilter = ({ onFilter }) => {
    return (
        <div className="filter">
            <span className="filter-label">Search:</span>
            <Input className='filter-input' onChange={(e) => onFilter(e.target.value)} />
        </div>
    );
};

export default GlobalFilter;