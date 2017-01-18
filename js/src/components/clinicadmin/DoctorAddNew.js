var React = require('react');
var Select = require('react-select');
var DOMPurify = require('dompurify');
import DoctorAddShared from './DoctorAddAndEditShared.js'
import {setAddDoctor, setNewDoctor, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor} from './Actions.js'

import {Constraints} from './ValidationConstrains.js';
import {USER_PIC_PATH} from './EnvVariables.js';
import {SANITIZING_ERROR, NEW_DOCTOR_NAME_ERROR, NIF_ERROR, NOT_EMPTY_TEMPLATE} from './Errors.js';

var DoctorAddNewHidden = React.createClass({

    render: function () {
        return (
            <a className="add-edit" onClick={this.props.handleAddClick}>
                <i className="fa fa-pencil" aria-hidden="true"></i>
                <span>Adicionar novo médico</span>
            </a>
        );
    }
});

var DoctorAddNew = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        multi: React.PropTypes.bool,
    },

    getInitialState: function () {
        return ({
            add: false,
            searchable: true,
            multi: false,
            doctorNames: [],
            result: {
                options: []
            }
        })
    },


    onChangeNewDoctorId (value) {
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor));
        if (value == undefined || value === '') {
            tempNewDoctor.doctor_id = -1;
            tempNewDoctor.name = "";
            tempNewDoctor.image = null;
            tempWrongFields.firstName = 'First name' + NOT_EMPTY_TEMPLATE;
            tempWrongFields.lastName = 'Last name' + NOT_EMPTY_TEMPLATE;
            tempWrongFields.nif = NIF_ERROR;
        } else {
            var name = this.findNameById(value);
            var image = this.findImageById(value);
            tempNewDoctor.doctor_id = value;
            tempNewDoctor.name = name;
            tempNewDoctor.image = image;
            tempNewDoctor.firstName = undefined;
            tempNewDoctor.lastName = undefined;
            tempNewDoctor.nif = undefined;
            tempWrongFields.firstName = false;
            tempWrongFields.lastName = false;
            tempWrongFields.nif = false;
        }
        this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
        this.props.dispatch(setNewDoctor(tempNewDoctor));
    },

    checkAndAddFieldToDoctor(fieldName, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined.
        if (fieldName === 'nif') {
            var validationResult = Constraints.nif(value);
        } else {
            var validationResult = Constraints.notEmptyString(value);
        }
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value ? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError ? prohibitedTagsError : validationResult,
            value);
    },

    setField: function (fieldName, wrong, value) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor));
        var tempFields = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempWrongFields[fieldName]=wrong;
        this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
        tempFields[fieldName]=value;
        this.props.dispatch(setNewDoctor(tempFields));
    },

    getSearchResults (input, callback) {
        console.log("getSearchResults", input);
        var result = {
            complete: false
        };
        if (typeof(input) === 'string' && input.replace(/^\s+|\s+$/g, '').length != 0) {
            input = input.toLowerCase();
            $.ajax({
                url: "/api/findDoctorByName?input=" + input,
                dataType: 'json',
                cache: false,
                success: function (data) {
                    result.options = data;
                    this.setState({resultOfNameSearch: result});
                    callback(null, result);
                }.bind(this),
                error: function (xhr, status, err) {
                    callback(err);
                }.bind(this)
            });
        }
        result.options = [];
        callback(null, result);
    },

    storeChosenDoctorName: function () {
        if (this.props.newDoctor.doctor_id > -1) {
            var name = this.findNameById(this.props.newDoctor.doctor_id);
        }
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempNewDoctor.name == undefined || tempNewDoctor == '' ? tempNewDoctor.name = name : {};
        this.props.dispatch(setNewDoctor(tempNewDoctor));
        this.props.dispatch(setAddDoctor(false));
    },

    findNameById(id) {
        var options = this.state.resultOfNameSearch.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].value == id) {
                return options[i].label
            }
        }
    },

    findImageById(id) {
        var options = this.state.resultOfNameSearch.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].value == id) {
                return options[i].image
            }
        }
    },

    handleAddClick: function () {
        if (this.props.addDoctor) {
            this.storeChosenDoctorName();
            this.props.dispatch(setAddDoctor(false))
        }
        else {
            this.props.dispatch(setAddDoctor(true))
        }

    },

    render: function () {

        return (
            this.props.addDoctor ?
                <DoctorAddShared handleShowClick={this.handleAddClick}
                                   data={this.props.newDoctor}
                                   {...this.props}
                                   saveButtonName="Adicionar"
                                   hideFormSign="Hide form"
                                   isEditModule={false}
                                   wrongFieldsInEditDoctor={this.props.wrongFieldsInEditDoctor}
                                   wrongFieldsInNewDoctor={this.props.wrongFieldsInNewDoctor}
                                   myDoctors={this.props.myDoctors}
                                   optionsDoctors={this.props.optionsDoctors}>
                    <div className={this.props.wrongFieldsInNewDoctor.doctor_id?"form__item invalid-input":"form__item"}>
                        <label>Find nome or NIF</label>
                        <Select
                            asyncOptions={this.getSearchResults}
                            value={this.props.newDoctor.doctor_id > -1? this.props.newDoctor.name:""}
                            noResultsText="No result found"
                            clearAllText="Clear value"
                            searchingText="searching text"
                            searchPromptText="start typing to search"
                            placeholder="start typing"
                            onChange={this.onChangeNewDoctorId}
                            cacheAsyncResults={true}/>
                    </div>

                    <div className="form__item">
                        <label>OR</label>
                    </div>
                    <div className={this.props.wrongFieldsInNewDoctor.firstName?"form__item invalid-input":"form__item"}>
                        <label>Enter new first name</label>
                        <input type="text" value={this.props.newDoctor.firstName}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'firstName')}/>
                    </div>
                    <div className={this.props.wrongFieldsInNewDoctor.lastName?"form__item invalid-input":"form__item"}>
                        <label>Enter new last name</label>
                        <input type="text" value={this.props.newDoctor.lastName}
                               placeholder="Enter new last name"
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'lastName')}/>
                    </div>

                    <div className={this.props.wrongFieldsInNewDoctor.nif?"form__item invalid-input":"form__item"}>
                        <label>Enter new NIF</label>
                        <input type="text" value={this.props.newDoctor.nif}
                               placeholder="Enter new NIF"
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'nif')}/>
                    </div>
                </DoctorAddShared> :
                <DoctorAddNewHidden handleAddClick={this.handleAddClick} {...this.props}/>
        );
    }
});

module.exports = DoctorAddNew;
