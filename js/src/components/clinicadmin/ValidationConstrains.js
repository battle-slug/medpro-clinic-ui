var moment = require('moment');

export const EMAIL_ERROR = "Email should be in format name@domain.zone.";
export const PHONE_ERROR = "Phone number should contain 10 digits. No other characters allowed.";
export const NIF_ERROR = "NIF should contain 10 digits. No other characters allowed.";
export const NOT_EMPTY_TEMPLATE = " must not be empty. Please enter at least 5 characters.";
export const ARRAY_NOT_EMPTY_TEMPLATE = " field must not be empty. Please select at lease one item.";
export const DATE_INVALID_TEMPLATE = " date is invalid.";
export const SELECT_MUST_BE_SELECTED = " must be selected.";

export const Constraints = {
    email: function (value) {
        if (!value || !/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(value)) {
            return EMAIL_ERROR;
        }
        return undefined;
    }, nif: function (value) {
        if (!value || !/^[0-9]{9,9}$/.test(value)) {
            return NIF_ERROR;
        }
        return undefined;
    }, phone: function (value) {
        if (!value || !/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
            return PHONE_ERROR
        }
        return undefined;
    }, notEmptyString: function (value) {
        if (!value || value.trim().length < 5) {
            return true
        }
        return undefined;
    }, notEmptyArray: function (value) {
        if (!value || value.length < 1) {
            return true
        }
        return undefined;
    }, address: function (value) {
        return this.notEmptyString(value) ? 'Address' + NOT_EMPTY_TEMPLATE : undefined;
    }, schedule: function (value) {
        return this.notEmptyString(value) ? 'Schedule' + NOT_EMPTY_TEMPLATE : undefined;
    }, commercial_name: function (value) {
        return this.notEmptyString(value) ? 'Name of the clinic' + NOT_EMPTY_TEMPLATE : undefined;
    }, insuranceCompanies: function (value) {
        return this.notEmptyArray(value) ? 'Insurance companies' + ARRAY_NOT_EMPTY_TEMPLATE :
            undefined;
    }, specialities: function (value) {
        return this.notEmptyArray(value) ? 'Specialities field' + ARRAY_NOT_EMPTY_TEMPLATE :
            undefined;
    }, regions: function (value) {
        if (!value || !value.region_id || value.region_id.length < 1) {
            return 'Region' + SELECT_MUST_BE_SELECTED;
        }
        return undefined;

    }, validityDateIsInvalid: function (value) {
        console.log('checking date: ', value);
        return moment.utc(value, "DD/MM/YYYY", true).isValid() ? false :
        'Package validity' + DATE_INVALID_TEMPLATE;
    },

    password: function (value) {
        var errors = [];

        if (value.length < 8) {
            errors.push(" Your password must be at least 8 characters")
        }
        if (value.search(/[a-z]/i) < 0) {
            errors.push(" Your password must contain at least one letter.")
        }
        if (value.search(/[0-9]/) < 0) {
            errors.push(" Your password must contain at least one digit.")
        }
        if (errors.length > 0) {
            return errors;
        }
        return false;
    },

    returnValid: function () {
        return undefined;
    }
};
