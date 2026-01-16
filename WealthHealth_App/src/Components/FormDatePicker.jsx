import React from 'react';
import { DatePicker, Space } from 'antd';
import dayjs from 'dayjs';

const FormDatePicker = ({ id, name, onChange, error, value }) => (
  <Space vertical>
    <DatePicker id={id}
      name={name}
      format="MM/DD/YYYY"
      onChange={onChange}
      status={error ? 'error' : ''}
      value={value ? dayjs(value) : null} />
  </Space>
);
export default FormDatePicker;