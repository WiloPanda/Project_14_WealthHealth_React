import React from 'react';
import { DownOutlined } from '@ant-design/icons';
import { Dropdown, Space } from 'antd';

const FormDropdown = ({ id, options, title, onSelect, error }) => {

    const items = options.map((option) => ({
        key: option.abbreviation || option.value,
        label: option.name,
        onClick: () => onSelect(option)
    }));

    const menuProps = {
        items,
        className: 'custom-dropdown-menu'
    };

    return (
        <Dropdown
            menu={menuProps}
            trigger={['click']}

        >
            <a id={id} onClick={(e) => e.preventDefault()}
                className={`ant-dropdown-trigger ${error ? 'input-error' : ''}`} >
                <Space>
                    {title}
                </Space>
                <DownOutlined />
            </a>
        </Dropdown>
    );
};

export default FormDropdown;