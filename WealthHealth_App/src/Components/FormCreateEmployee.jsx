import React, { useState } from 'react';
import FormDropdown from '@/Components/FormDropDown';
import FormDatePicker from '@/Components/FormDatePicker';
import { states, departments } from '@/Data/formOptions';
import { isValidText, isNotEmpty, isValidZipCode } from '@/Utils/validators';
import { useDispatch } from 'react-redux';
import { addEmployee } from '@/App/Slices/employeeReducer';
import { Modal } from 'hrnet-custom-modal-wealth-health';
import 'hrnet-custom-modal-wealth-health/dist/style.css';

const FormCreateEmployee = () => {

    const initialFormState = {
        firstName: '',
        lastName: '',
        dateOfBirth: '',
        startDate: '',
        street: '',
        city: '',
        state: null,
        zipCode: '',
        department: null
    };

    const dispatch = useDispatch();
    const [selectedState, setSelectedState] = useState("Select a state");
    const [selectedDept, setSelectedDept] = useState("Select a department");
    const [formData, setFormData] = useState(initialFormState);
    const [errors, setErrors] = useState({});
    const [isOpen, setIsOpen] = useState(false);
    const openModal = () => setIsOpen(true);
    const closeModal = () => setIsOpen(false);



    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    const handleDateChange = (date, dateString, name) => {
        setFormData({ ...formData, [name]: dateString });
        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    const handleDropdownChange = (item, name) => {
        const valueToStore = item.value || item.abbreviation || item.name;
        setFormData({ ...formData, [name]: valueToStore });

        if (name === 'state') setSelectedState(item.name);
        if (name === 'department') setSelectedDept(item.name);

        if (errors[name]) setErrors({ ...errors, [name]: '' });
    };

    // --- VALIDATION ---
    const validateForm = () => {
        const newErrors = {};
        if (!isValidText(formData.firstName)) newErrors.firstName = "First name is invalid.";
        if (!isValidText(formData.lastName)) newErrors.lastName = "Last name is invalid.";
        if (!isValidText(formData.city)) newErrors.city = "City name is invalid.";
        if (!isNotEmpty(formData.dateOfBirth)) newErrors.dateOfBirth = "Date of Birth is required.";
        if (!isNotEmpty(formData.startDate)) newErrors.startDate = "Start Date is required.";
        if (!isNotEmpty(formData.state)) newErrors.state = "Please select a State.";
        if (!isNotEmpty(formData.department)) newErrors.department = "Please select a Department.";
        if (!isValidZipCode(formData.zipCode)) newErrors.zipCode = "Zip Code must be 5 digits.";
        if (!isNotEmpty(formData.street)) newErrors.street = "Street address is required.";

        return newErrors;
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const formErrors = validateForm();

        if (Object.keys(formErrors).length > 0) {
            setErrors(formErrors);
            return;
        }

        dispatch(addEmployee(formData));
        setIsOpen(true);
        setFormData(initialFormState);
        setSelectedState("Select a state");
        setSelectedDept("Select a department");
    };

    return (
        <div className="create-employee-page">
            <form className="create-employee-form" onSubmit={handleSubmit}>
                <h3>Personnal Information</h3>

                <div className="form-line">
                    <div className="form-group">
                        <label htmlFor="firstName">First Name</label>
                        <input
                            type="text"
                            id="firstName"
                            name="firstName"
                            onChange={handleChange}
                            value={formData.firstName}
                            className={errors.firstName ? 'input-error' : ''}
                        />
                        {errors.firstName && <span className="error-msg">{errors.firstName}</span>}
                    </div>

                    <div className="form-group">
                        <label htmlFor="lastName">Last Name</label>
                        <input
                            type="text"
                            id="lastName"
                            name="lastName"
                            onChange={handleChange}
                            value={formData.lastName}
                            className={errors.lastName ? 'input-error' : ''}
                        />
                        {errors.lastName && <span className="error-msg">{errors.lastName}</span>}
                    </div>

                    <div className="form-date">
                        <label htmlFor="dateOfBirth">Date of Birth</label>
                        <FormDatePicker
                            id="dateOfBirth"
                            name="dateOfBirth"
                            onChange={(date, dateString) => handleDateChange(date, dateString, 'dateOfBirth')}
                            value={formData.dateOfBirth}
                            error={!!errors.dateOfBirth}
                        />
                        {errors.dateOfBirth && <span className="error-msg">{errors.dateOfBirth}</span>}
                    </div>

                    <div className="form-date">
                        <label htmlFor="startDate">Start Date</label>
                        <FormDatePicker
                            id="startDate"
                            name="startDate"
                            value={formData.startDate}
                            onChange={(date, dateString) => handleDateChange(date, dateString, 'startDate')}
                            error={!!errors.startDate}
                        />
                        {errors.startDate && <span className="error-msg">{errors.startDate}</span>}
                    </div>
                </div>

                <h3>Address</h3>
                <div className="form-group">
                    <label htmlFor="street">Street</label>
                    <input
                        type="text"
                        id="street"
                        name="street"
                        onChange={handleChange}
                        value={formData.street}
                        className={errors.street ? 'input-error' : ''}
                    />
                    {errors.street && <span className="error-msg">{errors.street}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="city">City</label>
                    <input
                        type="text"
                        id="city"
                        name="city"
                        value={formData.city}
                        onChange={handleChange}
                        className={errors.city ? 'input-error' : ''}
                    />
                    {errors.city && <span className="error-msg">{errors.city}</span>}
                </div>

                <div className="form-group">
                    <label>State</label>
                    <FormDropdown
                        id="state"
                        options={states}
                        title={selectedState}
                        onSelect={(item) => handleDropdownChange(item, 'state')}
                        error={!!errors.state}
                    />
                    {errors.state && <span className="error-msg">{errors.state}</span>}
                </div>

                <div className="form-group">
                    <label htmlFor="zipCode">Zip Code</label>
                    <input
                        type="number"
                        id="zipCode"
                        name="zipCode"
                        value={formData.zipCode}
                        onChange={handleChange}
                        className={errors.zipCode ? 'input-error' : ''}
                    />
                    {errors.zipCode && <span className="error-msg">{errors.zipCode}</span>}
                </div>

                <h3>Department</h3>
                <div className="form-group">
                    <label>Department</label>
                    <FormDropdown
                        id="department"
                        options={departments}
                        title={selectedDept}
                        onSelect={(item) => handleDropdownChange(item, 'department')}
                        error={!!errors.department}
                    />
                    {errors.department && <span className="error-msg">{errors.department}</span>}
                </div>

                <button type="submit" className="save-button">Save</button>
            </form>
            <Modal isOpen={isOpen} onClose={closeModal}>
                <p>Employee added successfully!</p>
            </Modal>
        </div>
    )
}

export default FormCreateEmployee;