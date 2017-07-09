var moment = require('moment');

import {CURRENT_PASSWORD_ERROR, REPEATE_PASSWORD_ERROR, EMAIL_ERROR, ARRAY_NOT_EMPTY_TEMPLATE, NOT_EMPTY_TEMPLATE, NIF_ERROR, DATE_INVALID_TEMPLATE, PHONE_ERROR, SELECT_MUST_BE_SELECTED, PRICE_ERROR} from './ValidationErrors.js';

export const Validator = {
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
        if (!value || value.length < 9 || value.length > 15 || !/^\+?\d+(-\d+)*$/.test(value)) {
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
        return this.notEmptyString(value) ? 'Endereço' + NOT_EMPTY_TEMPLATE : undefined;
    }, schedule: function (value) {
        return this.notEmptyString(value) ? 'Cronograma' + NOT_EMPTY_TEMPLATE : undefined;
    }, commercial_name: function (value) {
        return this.notEmptyString(value) ? 'Nome de clinica' + NOT_EMPTY_TEMPLATE : undefined;
    }, insuranceCompanies: function (value) {
        return this.notEmptyArray(value) ? 'Companhia de seguros' + ARRAY_NOT_EMPTY_TEMPLATE :
            undefined;
    }, specialities: function (value) {
        return this.notEmptyArray(value) ? 'Especialidade' + ARRAY_NOT_EMPTY_TEMPLATE :
            undefined;
    }, regions: function (value) {
        if (!value || !value.region_id || value.region_id.length < 1) {
            return 'Região' + SELECT_MUST_BE_SELECTED;
        }
        return undefined;

    },  price: function (value) {
        if (!value || !/^(\d{1,3})?(,?\d{3})*(\.\d{2})?$/.test(value)) {
            return PRICE_ERROR
        }
        return undefined;

    },date: function (value) {
        return moment.utc(value, 'DD/MM/YYYY', true).isValid() ? false :
        true;
    },

    password: function (value) {
        var errors = [];

        if (value.length < 8) {
            errors.push(' A sua senha deve ter no mínimo 8 caracteres')
        }
        if (value.search(/[a-z]/i) < 0) {
            errors.push(' A sua senha deve conter pelo menos uma letra.')
        }
        if (value.search(/[0-9]/) < 0) {
            errors.push(' A sua senha deve conter pelo menos um dígito.')
        }
        if (errors.length > 0) {
            return errors;
        }
        return false;
    },

    description: function (value) {
      return this.returnValid();
    },

    comments: function (value) {
        return this.returnValid();
    },

    services: function (value) {
        return this.returnValid();
    },

    education: function (value) {
        return this.returnValid();
    },

    firstName: function (value) {
        return this.notEmptyString(value)?'Nome'+NOT_EMPTY_TEMPLATE:false;
    },

    lastName: function (value) {
        return this.notEmptyString(value)?'Apelido'+NOT_EMPTY_TEMPLATE:false;
    },

    name: function (value) {
        return this.notEmptyString(value)?'Nome'+NOT_EMPTY_TEMPLATE:false;
    },

    insuranceNumber: function (value) {
        return this.notEmptyString(value)?'Numero utente de saúde'+NOT_EMPTY_TEMPLATE:false;
    },

    cardNumber: function (value) {
        return this.notEmptyString(value)?'Numero de cartão'+NOT_EMPTY_TEMPLATE:false;
    },

    startedWorking: function (value) {
        var parsedDate = moment.utc(value, 'YYYY', true);
        return parsedDate.isValid()&&parsedDate.isAfter('1940-01-01','year') ? false :
        'Data de início do trabalho:'+ DATE_INVALID_TEMPLATE;
    },

    birthDate: function (value) {
        var parsedDate = moment.utc(value, 'DD/MM/YYYY', true);
        if (!parsedDate.isValid() || parsedDate.isAfter(moment())) {
            return 'Data de nacimiento: '+DATE_INVALID_TEMPLATE;
        }
        return false;
    },

    returnValid: function () {
        return false;
    },

    title: function(value) {
      return this.notEmptyString(value) ? 'Title' + NOT_EMPTY_TEMPLATE : false;
    },

    text: function(value) {
        return this.returnValid();
    },


    validFrom: function (value) {
      var parsedDate = moment.utc(value, 'YYYY-MM-DD', true);
      if (!parsedDate.isValid()) {
        return 'Início' + DATE_INVALID_TEMPLATE;
      }
      return false;
    },

    validTo: function (value) {
      var parsedDate = moment.utc(value, 'YYYY-MM-DD', true);
      if (!parsedDate.isValid()) {
        return 'Expiração' + DATE_INVALID_TEMPLATE;
      }
      return false;
    }
};
