const regexTextOnly = /^[a-zA-ZÀ-ÿ\s-]+$/;

export const isValidText = (value) => {
    return value && regexTextOnly.test(value.trim());
};

export const isNotEmpty = (value) => {
    return value !== null && value !== '' && value !== undefined;
};

export const isValidZipCode = (zipCode) => {
    const regexZip = /^[0-9]{5}$/;
    return regexZip.test(zipCode);
};