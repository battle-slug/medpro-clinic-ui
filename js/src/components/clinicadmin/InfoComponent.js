var React = require('react');
var Select = require('react-select');
var DOMPurify = require('dompurify');
import {setMyClinicInfo, setMyInfoEditFlag, setWrongFieldsInMyClinicInfo, setWrongFieldsInMyUserInfo, setOptionsIns, setMyUserInfo, setOptionsRegions} from './Actions.js'

import {Validator} from './Validator.js';
import {USER_PIC_PATH, GOOGLE_MAPS_API_KEY} from './EnvVariables.js'
import {showSpinner, hideSpinner, showMessage, hideMessage, intersperse, charactersLeft} from './utils.js';
import {CURRENT_PASSWORD_ERROR, REPEATE_PASSWORD_ERROR, SANITIZING_ERROR} from './ValidationErrors.js';
import {TEXTAREA_MAX_VALUE} from './constants.js';

var ImageName = React.createClass({
    render: function () {
        return (<span className="upload-image__file-name"><i className="fa fa-picture-o"
                                                             aria-hidden="true"></i>{this.props.logoName}</span>)
    }

});

var InfoComponent = React.createClass({

    prepareForSaving: function (data) {
        // console.log('prepareForSaving', data);
        data.clinic.paidTill = moment.utc(data.clinic.paidTill, "MM/DD/YYYY").toDate();
        data.clinic.imageBase64 = this.state.imageBase64;
        return data;
    },

    getInsuranceCompanies: function (callback) {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        $.ajax({
            url: "/api/inscompanies",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                var options = [];
                for (var i = 0; i < data.length; i++) {
                    options.push(new option(data[i].id, data[i].name))
                }
                ;
                callback(setOptionsIns(options));
            }.bind(this),
            error: function (xhr, status, err) {
                showMessage('fail', 'Error', ['Error connecting to the server', 'Please try'
                + ' again later']);
            }.bind(this)
        });
    },

    getRegions: function (callback) {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        $.ajax({
            url: "/api/regions/",
            dataType: 'json',
            cache: false,
            success: function (data) {
                var optionsReg = [];
                for (var i = 0; i < data.length; i++) {
                    var opt = new option(data[i].district_id + data[i].distName, data[i].distName + ":", '#666666');
                    opt.disabled = true;
                    optionsReg.push(opt);
                    var regs = data[i].regions;
                    for (var j = 0; j < regs.length; j++) {
                        var opt = new option(regs[j].region_id, "-" + regs[j].regName, '#6BB476');

                        optionsReg.push(opt);
                    }
                    ;
                }
                ;
                callback(setOptionsRegions(optionsReg));
            }.bind(this),
            error: function (xhr, status, err) {
                showMessage('fail', 'Error', ['Error connecting to the server', 'Please try'
                + ' again later']);
            }.bind(this)
        });
    },


    getMyInfo: function () {
        showSpinner();
        $.ajax({
            url: "/api/getMyInfo",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                // console.log("Got data", data);
                hideSpinner();
                this.props.dispatch(setMyClinicInfo(data.clinic));
                this.props.dispatch(setMyUserInfo(data.user));
            }.bind(this),
            error: function (xhr, status, err) {
                hideSpinner();
                showMessage('fail', 'Error', ['Error connecting to the server', 'Please try'
                + ' again later']);
            }.bind(this)
        });
    },

    componentDidMount: function () {
        this.getMyInfo();
        this.getInsuranceCompanies(this.props.dispatch);
        this.getRegions(this.props.dispatch);
    },

    handleEditClick: function (event) {
        event.preventDefault();
        if (this.props.myInfoEditFlag) {
            this.props.dispatch(setMyInfoEditFlag(false))
        } else {
            this.props.dispatch(setMyInfoEditFlag(true))
        }
    },

    render: function () {
        return (
            this.props.myInfoEditFlag ? <InfoEditForm handleEditClick={this.handleEditClick} {...this.props} /> :
                <InfoShow handleEditClick={this.handleEditClick} {...this.props}  />
        );
    }
});


var InfoShow = React.createClass({

    renderArrayToString: function (array, fieldName) {
        return array.map(a => a[fieldName]).join(', ');
    },

    render: function () {

        return (
            <section className="form form--info-page">
                <section>
                    <h2 className="form__header">General information</h2>

                    <div className="form__item">
                        <span className="form__label">Nome</span>
                        <span className="form__value">{this.props.ClinicInfo.commercial_name}</span>
                    </div>
                    <div className="form__item">
                        <span className="form__label">Endereço</span>
                        <span className="form__value">{this.props.ClinicInfo.address}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">NIF</span>
                        <span className="form__value">{this.props.ClinicInfo.nif}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Telefone</span>
                        <span className="form__value">{this.props.ClinicInfo.phone}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Email</span>
                        <span className="form__value">{this.props.ClinicInfo.email}</span>
                    </div>

                    <div className="form__item form__item--image form__item--image-logo">
                        <span className="form__label">Logotipo</span>
                        <span className="no-image" id="no-image-block">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>
                        <img className="invisible" id="image-block" src={'/images/clinic/' + this.props.ClinicInfo.image + '.png'} alt="Imagem" width="70" height="70"/>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Informação</span>

                        <p className="form__value form__value--info">{this.props.ClinicInfo.description}</p>
                    </div>
                    <div className="form__item">
                        <span className="form__label">Hórario</span>
                        <span className="form__value">{this.props.ClinicInfo.schedule}</span>
                    </div>

                    <div className="map">
                      <iframe
                          src= {"https://www.google.com/maps/embed/v1/place?q="+encodeURIComponent(this.props.ClinicInfo.address)+"&key="+GOOGLE_MAPS_API_KEY}
                          width="540" height="450" allowFullScreen>
                      </iframe>
                    </div>
                </section>

                <section>

                    <div className="form__item">
                        <span className="form__label">Liste das especialidades</span>
                        <span
                            className="form__value">{this.renderArrayToString(this.props.ClinicInfo.specialities, "specName")}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Liste das seguradores</span>
                            <span
                                className="form__value">{this.renderArrayToString(this.props.ClinicInfo.insuranceCompanies, "name")}</span>
                    </div>
                </section>
                <button type="button" className="btn form__btn" onClick={this.props.handleEditClick}>
                    <span>Editar</span>
                </button>
            </section>
        );
    }
});


var InfoEditForm = React.createClass({

    getInitialState: function () {
        return ({
            searchable: true, selectSpecValue: undefined, multi: true, selectedSpecs: [],
            insCompList: [], selectedIns: [],

            clinic: {
                clinic: JSON.parse(JSON.stringify(this.props.ClinicInfo)),
                user: JSON.parse(JSON.stringify(this.props.UserInfo))
            }, wrongFields: {clinic: {}, user: {}},
            insuranceCompanies: [],
            specialities: []
        })
    },

    componentDidMount: function () {

           this.prepareSelects();
    },


    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) {
            return;
        }
        var deleteSelectedSpec = this.deleteSelectedOption;
        var nodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.id;
            var name = mode === "specialities" ? option.specName : option.name;
            return (<div className="chosen-specs__item" key={id}>
                <span>{name}</span>
                <span className="Select-clear-zone"
                      onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
            </div>);
        });
        return <div className="chosen-specs">{nodes.length === 0 ? 'no options chosen' :
            nodes}</div>;
    },

    // Function for preparing list for selects. If an item is part of the clinic then
    // it should not appear in select list and be accessible for selecting, otherwise
    // the user can try to select already selected item which is very confusing.
    prepareSelects: function () {
        // Take actual list of all items.
        var tempInsurance = JSON.parse(JSON.stringify(this.props.insuranceCompaniesOptions));
        // Iterate through the list of items
        for (var i = tempInsurance.length - 1; i > -1; i--) {
            // and try to find each of them in the corresponding list of the clinic.
            for (var j = 0; j < this.state.clinic.clinic.insuranceCompanies.length; j++) {
                // If found,
                if (tempInsurance[i].value == this.state.clinic.clinic.insuranceCompanies[j].id) {
                    // then delete from the select list.
                    tempInsurance.splice(i, 1);
                    break;
                }
            }
        }
        var tempSpecialities = JSON.parse(JSON.stringify(this.props.specialitiesOptions));
        for (var i = tempSpecialities.length - 1; i > -1; i--) {
            for (var j = 0; j < this.state.clinic.clinic.specialities.length; j++) {
                if (tempSpecialities[i].value
                    == this.state.clinic.clinic.specialities[j].speciality_id) {
                    tempSpecialities.splice(i, 1);
                    break;
                }
            }
        }
        this.setState({
            insuranceCompanies: tempInsurance, specialities: tempSpecialities
        });
    },

    getOptionName: function (id, mode) {
        for (var i = 0; i < this.state[mode].length; i++) {
            if (this.state[mode][i].value === id) {
                return this.state[mode][i].label;
            }
        }
    },

    // Function for deletion selected items from the clinic object. After deletion
    // the item returned to the select list to be shown in select and be accessible
    // for selecting by user again.
    deleteSelectedOption: function (id, mode) {
        var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
        var toDelete = JSON.parse(JSON.stringify(this.state.clinic.clinic[mode]));

        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        tempClinic.clinic[mode] = selectedOptions;
        this.setState({
            clinic: tempClinic
        });
        // All the selects we have here are obligatory. That means that if any of them
        // contains no elements, the field should be marked as wrong.
        if (selectedOptions.length === 0 && mode == 'specialities') {
            var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
            tempWrongFields.clinic[mode] = true;
            this.setState({
                wrongFields: tempWrongFields
            });
        }
        this.addDeletedOptionToSelect(id, mode);
    },

    // Helper function for returning the item that was deleted from the clinic object
    // back to the corresponding select list.
    addDeletedOptionToSelect: function (id, mode) {
        var tempOptions = JSON.parse(JSON.stringify(this.state[mode]));
        var allOptions = this.props[mode + 'Options'];
        for (var i = 0; i < allOptions.length; i++) {
            if (id == allOptions[i].value) {
                tempOptions.push({value: allOptions[i].value, label: allOptions[i].label});
                break;
            }
        }
        tempOptions = tempOptions.sort(function (a, b) {
            var keyA = a.label, keyB = b.label;
            return keyA.localeCompare(keyB);
        });
        this.setState({[mode]: tempOptions});
    },

    deleteFromArrayById: function (array, id, mode) {
        // console.log(array, id, mode);
        var fieldName = mode === "specialities" ? "speciality_id" :
            mode === 'options' ? 'value' : "id";
        // console.log(fieldName);
        var i = 0;
        while (i < array.length) {
            if (array[i][fieldName] == id) {
                console.log('found to delete ', id);
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    // Checks if value already exists in the array.
    valueExists (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] == id) {
                return true
            }
        }
        return false
    },

    // Function for adding selected items to the clinic object. The selected values
    // will be deleted from the corresponding select list and will not appear and
    // accessible for selection until they are not deleted from the clinic object.
    updateSelectedValues: function (fieldName, newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        // Check if empty value selected or somehow selected a value that was already
        // selected before, and do not proceed if any.
        if (tempValue !== 'all' && !this.valueExists(this.state.clinic.clinic[fieldName], tempValue,
                fieldName)) {

            var optionName = this.getOptionName(tempValue, fieldName);

            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue, specName: optionName
            } : {id: tempValue, name: optionName};

            var tempClinic = (JSON.parse(JSON.stringify(this.state.clinic)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.state.wrongFields)));

            // if a value selected then at least one item is selected and field should
            // not longer be marked as wrong.
            tempWrongFields.clinic[fieldName] = false;
            tempClinic.clinic[fieldName].push(newOption);

            // Remove from the corresponding list of items accessible for selecting.
            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');

            this.setState({
                clinic: tempClinic, wrongFields: tempWrongFields, [fieldName]: tempOptions
            });
        }
    },

    updateRegion: function (value) {
        var tempMyInfo = JSON.parse(JSON.stringify(this.props.ClinicInfo));
        var regName = this.getOptionName(value, 'regions');
        tempMyInfo.regions = {region_id: value, regName: regName};
        this.props.dispatch(setMyClinicInfo(tempMyInfo))
    },

    onFileChange: function (e) {
        if (e.target.files[0].size > 200000) {
            this.setState({
                logoName: "Sorry, file size should not exceed 200 kb"
            })
        }
        else {
            this.setState({
                logoName: e.target.files[0].name
            });
            this.getBase64Image(e.target.files[0], this.setStateCallback);
        }
    },

    setField: function (fieldName, wrong, value, type) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempClinicFields = (JSON.parse(JSON.stringify(this.state.clinic)));
        if (fieldName === 'state') {
            tempClinicFields.clinic.state.type = value;
        }
        else {
            tempWrongFields[type][fieldName] = wrong;
            tempClinicFields[type][fieldName] = value;
        }
        // console.log('setField', tempClinicFields);
        this.setState({
            wrongFields: tempWrongFields, clinic: tempClinicFields
        })
    },

    validateAllClinicFieldBeforeSaving: function (errors, tempWrongFields) {
        var requiredFieldsInClinic = ['commercial_name','email','nif','phone','address','schedule','regions','specialities'];

        for (var i=0; i<requiredFieldsInClinic.length;i++) {
            var error = Validator[requiredFieldsInClinic[i]](this.state.clinic.clinic[requiredFieldsInClinic[i]]);
            if (error) {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = false;
            }
        }
    },

    // This function checks if account credentials changed, and if they are, validates new data.
    // It checks that if email and/or password changed, the current password is entered.
    validateAllUserFieldBeforeSaving: function (errors, tempWrongFields) {

        var oldEmail = this.props.UserInfo.email;
        var newEmail = this.state.clinic.user.email;

        // Check if user email changed.
        if (oldEmail !== newEmail) {
            var errorEmail = Validator.email(newEmail);
            if (errorEmail) {
                tempWrongFields.user.email = errorEmail;
                errors.push(errorEmail);
                var currentPasswordCheckResult= this.checkCurrentPassword();
                tempWrongFields.user.currentPassword = currentPasswordCheckResult;
                if (currentPasswordCheckResult) {
                    errors.push(currentPasswordCheckResult);
                }
                else {
                    tempWrongFields.user.currentPassword = false;
                }
            }
            else {
                tempWrongFields.user.email = false;
            }
        } else {
            tempWrongFields.user.email = false;
            tempWrongFields.user.currentPassword = false;
        }

        // Check if new password set.
        if (this.state.clinic.user.passwordNew && this.state.clinic.user.passwordNew.length > 0) {

            var passwordNewValidationResult = Validator.password(this.state.clinic.user.passwordNew);

            if (passwordNewValidationResult) {
                for (var i  = 0; i < passwordNewValidationResult.length; i++) {
                    errors.push(passwordNewValidationResult[i]);
                }
                tempWrongFields.user.passwordNew = passwordNewValidationResult;
                tempWrongFields.user.passwordNewRepeat = '';
            }
            else {
                tempWrongFields.user.passwordNew = false;
                tempWrongFields.user.passwordNewRepeat = false;
            }

            if (this.state.clinic.user.passwordNew != this.state.clinic.user.passwordNewRepeat) {
                errors.push(REPEATE_PASSWORD_ERROR);
                tempWrongFields.user.passwordNewRepeat = REPEATE_PASSWORD_ERROR;
            } else {
                tempWrongFields.user.passwordNewRepeat = false;
            }

            if (!currentPasswordCheckResult) {
                var currentPasswordCheckResult = this.checkCurrentPassword();
                tempWrongFields.user.currentPassword = currentPasswordCheckResult;
                if (currentPasswordCheckResult) {
                    errors.push(currentPasswordCheckResult);
                }
                else {
                    tempWrongFields.user.currentPassword = false;
                }
            }
        }
        else {
            tempWrongFields.user.passwordNew = false;
            tempWrongFields.user.passwordNewRepeat = false;
            tempWrongFields.user.currentPassword = false;
        }
    },

    sanitizeAllClinicFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['commercial_name','email','nif','phone','address','schedule','description'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.state.clinic.clinic[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    sanitizeAllUserFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['email'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.state.clinic.user[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    checkCurrentPassword: function() {
        if (!this.state.clinic.user.currentPassword
            || this.state.clinic.user.currentPassword.length == 0) {
            return CURRENT_PASSWORD_ERROR;
        }
        else {
            return false;
        }
    },

    getBase64Image: function (imgElem, callback) {
        var reader = new FileReader();
        reader.addEventListener("load", function () {
          // console.log('UPLOAAAAD');
            callback(reader.result);
        }, false);
        reader.readAsDataURL(imgElem);
    },

    setStateCallback: function(object) {
        this.setState({imageBase64: object});
    },

    prepareForSaving: function (data) {
        data.clinic.imageBase64 = this.state.imageBase64;
        return data;
    },

    addBooleanField(fieldName, type, event) {
        switch (fieldName) {
            case 'stateACTIVE':
                this.setField('state', false, 'ACTIVE', type);
                break;

            case 'stateNotActive':
                this.setField('state', false, 'inactive', type);
                break;
        }
    },

    addFieldToInfo(fieldName, type, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined. If field name contains 'password',
        // should be validated separately.
        if (fieldName.indexOf('password') == -1 && fieldName.indexOf('Password') == -1 ) {
            var validationResult = Validator[fieldName](value);
        } else {
            // Don't validate current password, only new passwords.
            if (fieldName.indexOf('current') !== -1) {
                var validationResult = false;
            } else {
                var validationResult = Validator.password(value);
            }
        }
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError?prohibitedTagsError:validationResult, value, type);
    },

    handleSaveButtonClick: function (event) {
        event.preventDefault();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var errors = [];

        this.validateAllClinicFieldBeforeSaving(errors, tempWrongFields);
        this.validateAllUserFieldBeforeSaving(errors, tempWrongFields);

        var sanitizingErrors = [];
        this.sanitizeAllClinicFieldsBeforeSaving(sanitizingErrors, tempWrongFields.clinic);
        this.sanitizeAllUserFieldsBeforeSaving(sanitizingErrors, tempWrongFields.user);

        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }

        this.setState({
            wrongFields: tempWrongFields
        });

        if (errors.length > 0) {
            showMessage('fail', 'Error', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Error, please check entered data"]
            });
            return;
        }

        showSpinner();

        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/saveMyInfo",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify(this.prepareForSaving(this.state.clinic)),
            cache: false,
            success: function (data) {
                hideSpinner();
                showMessage('success', 'Success', ['Clinic saved successfully']);
            }.bind(this),
            error: function (xhr, status, err) {
                // console.log("Error", xhr, status, err);
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Error', ['Please login first']);
                        break;
                    default:
                        showMessage('fail', 'Error', ['Error saving clinic details', 'Please try'
                        + ' again later']);
                }
            }.bind(this)
        });
    },

    render: function () {
      return (
        <form className="form form--modal">
            <button type="reset" className="cancel" onClick={this.props.handleEditClick}>
                <i className="fa fa-close" aria-hidden="true"></i>
                <span>Fechar forma e acabar mudanças</span>
            </button>

            <fieldset>

                <div
                    className={this.state.wrongFields.clinic.commercial_name?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                    <label htmlFor="name">Nome</label>
                    <input type="text" id="name" placeholder="Escreve o nome"
                           value={this.state.clinic.clinic.commercial_name}
                           onChange={this.addFieldToInfo.bind(this, 'commercial_name', 'clinic')}/>
                </div>

                <div
                    className={this.state.wrongFields.clinic.address?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                    <label htmlFor="address">Endereço</label>
                    <input type="text" id="address" placeholder="Escreve a morada"
                           value={this.state.clinic.clinic.address}
                           onChange={this.addFieldToInfo.bind(this, 'address', 'clinic')}/>
                </div>

                <div
                    className={this.state.wrongFields.clinic.nif?"form__item invalid-input":"form__item"}>
                    <label htmlFor="nif">NIF</label>
                    <input type="text" id="nif" placeholder="Escreve o NIF"
                           value={this.state.clinic.clinic.nif}
                           onChange={this.addFieldToInfo.bind(this, 'nif', 'clinic')}/>
                </div>

                <div
                    className={this.state.wrongFields.clinic.phone?"form__item invalid-input":"form__item"}>
                    <label htmlFor="phone">Telefone</label>
                    <input type="text" id="phone" placeholder="Escreve o telefone"
                           value={this.state.clinic.clinic.phone}
                           onChange={this.addFieldToInfo.bind(this, 'phone', 'clinic')}/>
                    <a className="add-new-line">Adicionar</a>
                </div>

                <div
                    className={this.state.wrongFields.clinic.email?"form__item invalid-input":"form__item"}>
                    <label htmlFor="email">Contacto email</label>
                    <input type="text" id="email" placeholder="Escreve o email principal"
                           value={this.state.clinic.clinic.email}
                           onChange={this.addFieldToInfo.bind(this, 'email', 'clinic')}/>
                    <a className="add-new-line">Adicionar</a>
                </div>

                <div className="form__item form__item--image">
                    <label>Logotipo</label>
                    {this.state.clinic.clinic.image ? <img src={USER_PIC_PATH + this.state.clinic.clinic.image} id="image-block-upload" alt="Imagem" width="70" height="70"/> : <span className="no-image">
                      <i className="fa fa-camera" aria-hidden="true"></i>
                    </span>}

                    <div className="upload-image">
                        <input type="file" id="image" accept="image/gif, image/jpeg, image/png"
                               onChange={this.onFileChange}/>
                        <label htmlFor="image">
                            <i className="fa fa-pencil"
                               aria-hidden="true"></i>{this.state.logoName == undefined ?
                            'Escoger imagem' : this.state.logoName}</label>
                        <span className="upload-image__file-name invisible"><i
                            className="fa fa-picture-o"
                            aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                    </div>
                </div>

                <div className={this.state.wrongFields.clinic.regions ? "form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                    <label>Region</label>
                    <Select ref="stateSelect"
                            value={this.state.clinic.clinic.regions.region_id}
                            options={this.props.optionsRegions}
                            onChange={this.updateRegion}
                            searchable={true}
                            clearable={false}
                            placeholder="Enter region"/>
                </div>

                <div className={this.state.wrongFields.clinic.specialities?"form__item invalid-input":"form__item"}>
                    <label>Especialidades</label>

                    <Select ref="stateSelect"
                            value={undefined}
                            options={this.state.specialities}
                            onChange={this.updateSelectedValues.bind(this, "specialities")}
                            searchable={true}
                            placeholder="Enter speciality"/>

                    {this.renderSelectedOptions("specialities",
                        this.state.clinic.clinic.specialities)}
                </div>

                <div className={this.state.wrongFields.clinic.insuranceCompanies?"form__item invalid-input":"form__item"}>
                    <label>Seguro</label>

                    <Select ref="stateSelect"
                            value={undefined}
                            options={this.state.insuranceCompanies}
                            onChange={this.updateSelectedValues.bind(this, "insuranceCompanies")}
                            searchable={true}
                            placeholder="Enter insurance company"/>


                    {this.renderSelectedOptions("insuranceCompanies",
                        this.state.clinic.clinic.insuranceCompanies)}

                </div>

                <div
                    className={this.state.wrongFields.clinic.description?"form__item form__item--textarea invalid-input":"form__item form__item--textarea"}>
                    <div className="form__counter">
                      <span className="form__characters">{charactersLeft(this.state.clinic.clinic.description)}</span>
                      <span>characters left</span>
                    </div>
                    <label htmlFor="info">Informação</label>
                    <textarea id="info"
                              value={this.state.clinic.clinic.description}
                              maxLength={TEXTAREA_MAX_VALUE}
                              onChange={this.addFieldToInfo.bind(this, 'description', 'clinic')}
                              placeholder="Describe the clinic">
                    </textarea>
                </div>

                <div
                    className={this.state.wrongFields.clinic.schedule?"form__item form__item--full-width invalid-input":"form__item form__item--full-width"}>
                    <label htmlFor="schedule">Hórario</label>
                    <input type="text" id="schedule" placeholder="Escreve o hórario da clinica"
                           value={this.state.clinic.clinic.schedule}
                           onChange={this.addFieldToInfo.bind(this, 'schedule', 'clinic')}/>
                </div>
                <div className="form__item">
                    <label>Estado</label>

                    <div className="form__options form__options--radio">
                        <div className="form__item">
                            <input type="radio" id="info-radio-1" name="information-form-radio"
                                   checked={this.state.clinic.clinic.state.type !='ACTIVE'}
                                   onChange={this.addBooleanField.bind(this, 'stateNotActive', 'clinic')}/>
                            <label htmlFor="info-radio-1">Inactiva</label>
                        </div>
                        <div className="form__item">
                            <input type="radio" id="info-radio-2" name="information-form-radio"
                                   checked={this.state.clinic.clinic.state.type ==='ACTIVE'}
                                   onChange={this.addBooleanField.bind(this, 'stateACTIVE', 'clinic')}/>
                            <label htmlFor="info-radio-2">Ativa</label>
                        </div>
                    </div>
                </div>

            </fieldset>

            <fieldset>
                <legend className="form__header">Аuthorization information</legend>

                <div className={this.state.wrongFields.user.email?"form__item invalid-input":"form__item"}>
                    <label htmlFor="auth-email">Email<sup>*</sup></label>
                    <input type="text"
                           id="auth-email" placeholder="Do something" value={this.state.clinic.user.email}
                           onChange={this.addFieldToInfo.bind(this, 'email','user')}/>
                </div>

                <div className={this.state.wrongFields.user.currentPassword?"form__item invalid-input":"form__item"}>
                    <label htmlFor="current-password">Current password</label>
                    <input type="password" id="current-password" placeholder="Do something"
                           onChange={this.addFieldToInfo.bind(this, 'currentPassword','user')}/>
                </div>
                <div className={this.state.wrongFields.user.passwordNew?"form__item invalid-input":"form__item"}>
                    <label htmlFor="repeat-password">Mudar o password<sup>*</sup></label>
                    <input type="password" id="repeat-password" placeholder="Do something"
                           onChange={this.addFieldToInfo.bind(this, 'passwordNew','user')}/>
                </div>
                <div className={this.state.wrongFields.user.passwordNewRepeat?"form__item invalid-input":"form__item"}>
                    <label htmlFor="confirm-password">Confirme o password<sup>*</sup></label>
                    <input type="password" id="confirm-password" placeholder="Do something"
                           onChange={this.addFieldToInfo.bind(this, 'passwordNewRepeat','user')}/>
                </div>

            </fieldset>
            <button className="btn form__btn" onClick={this.handleSaveButtonClick}>
                <span>Guardar</span>
            </button>
            <a className="terms">Termos e condições do MedPRO</a>
        </form>
      );
    }
});


module.exports = InfoComponent;
