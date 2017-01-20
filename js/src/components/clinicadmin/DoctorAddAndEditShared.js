var React = require('react');
var Select = require('react-select');
var DOMPurify = require('dompurify');

import Horario from './Schedule.js'
import VacationsComponent from './Vacations.js'
import {setServices,setSelectedSpecs,setDescription,setStartedWorking,setPrice, setAddDoctor, setNewDoctor, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './Actions.js'
import {Validator} from './Validator.js';
import {USER_PIC_PATH} from './EnvVariables.js'
import {showSpinner, hideSpinner, showMessage, hideMessage, intersperse} from './Utils.js';
import {SANITIZING_ERROR, NEW_DOCTOR_NAME_ERROR, NIF_ERROR, NOT_EMPTY_TEMPLATE, ARRAY_NOT_EMPTY_TEMPLATE} from './Errors.js';
import {EMPTY_DOCTOR} from './Constants.js';
var ImageName = React.createClass({
    render: function () {
        return (
            <span className="upload-image__file-name">
                <i className="fa fa-picture-o" aria-hidden="true"></i>{this.props.logoName}
            </span>
        )
    }
});

var DoctorEditSharedComponent = React.createClass({

    getInitialState: function () {
        return ({
            searchable: true, selectSpecValue: undefined, multi: true, selectedSpecs: [],
            insCompList: [], selectedIns: [], priceWrong: true, firstNameWrong: true,
            lastNameWrong: true, nifWrong: true, saveMessages: []
        })
    },

    updateSpecValue: function (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.props.data.specialities, tempValue)) {
            this.setState(this.state);
        }
        else {
            var specName = this.getSpecName(tempValue);
            var newSpec = {speciality_id: tempValue, specName: specName};
            var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.props.wrongFields)));

            tempWrongFields.specialitiesWrong = false;
            tempFields.specialities.push(newSpec);
            if (!this.props.isEditModule) {
                this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
                this.props.dispatch(setNewDoctor(tempFields))
            }
            else {
                this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
                this.props.dispatch(setDoctorEdit(tempFields))
            }
        }
    },

    getSpecName: function (specId) {
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value === specId) {
                return this.props.optionsSpec[i].label;
            }
        }
    },

    deleteSelectedSpecialities: function (id) {
        var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
        var tempWrongFields = (JSON.parse(JSON.stringify(this.props.wrongFields)));

        this.deleteFromSpecsArrayById(tempFields.specialities, id);

        if (tempWrongFields.specialities.length === 0) {

            tempWrongFields.specialities = 'Specialities' + ARRAY_NOT_EMPTY_TEMPLATE;

        }
        else {
            tempWrongFields.specialities = false;
        }

        if (!this.props.isEditModule) {
            this.props.dispatch(setNewDoctor(tempFields));
            this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
        }
        else {
            this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
            this.props.dispatch(setDoctorEdit(tempFields));
        }
    },

    deleteFromSpecsArrayById: function (array, id) {
        var i = 0;
        while (i < array.length) {
            if (array[i].speciality_id === id) {
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    valueExists (array, id) {
        for (var i = 0; i < array.length; i++) {
            if (array[i].speciality_id === id) {
                return true
            }
        }
        return false
    },

    renderSelectedSpecs: function (specs) {
        if (specs === undefined || specs === null) {
            return;
        }
        var deleteSelectedSpec = this.deleteSelectedSpecialities;
        var specNodes = specs.map(function (spec) {
            return (<div className="chosen-specs__item" key={spec.speciality_id}>
                <span>{spec.specName}</span><span className="Select-clear-zone"
                                                  onClick={deleteSelectedSpec.bind(null, spec.speciality_id)}></span>
            </div>);
        });
        return <div className="chosen-specs">{specNodes.length === 0 ? 'no options chosen' :
            specNodes}</div>;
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
            getBase64Image(e.target.files[0], this.setStateCallback);
        }
    },

    setStateCallback: function (object) {
        this.setState({imageBase64: object});
    },

    checkAndAddFieldToDoctor(fieldName, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined.
        if (fieldName === 'nif') {
            var validationResult = Validator.nif(value);
        }
        else {
            var validationResult = Validator[fieldName](value);
        }
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value ? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError ? prohibitedTagsError : validationResult,
            value);
    },

    addBooleanField(fieldName, event) {
        var value = event.target.checked;
        switch (fieldName) {
            case 'stateActive':
                this.setField('state', false, 'ACTIVE');
                break;

            case 'stateNotActive':
                this.setField('state', false, 'inactive');
                break;
            default: this.setField(fieldName, false, value);
        }
    },

    setField: function (fieldName, wrong, value) {
        console.log('setField ', fieldName, wrong, value);
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var tempFields = (JSON.parse(JSON.stringify(this.props.data)));

        if (fieldName === 'state') {
            tempFields.state.type = value;
        } else {
            tempWrongFields[fieldName] = wrong;
            tempFields[fieldName] = value;
        }
        console.log('setField ', tempWrongFields, tempFields);

        if (!this.props.isEditModule) {
            this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
            this.props.dispatch(setNewDoctor(tempFields));
        }
        else {
            this.props.dispatch(setDoctorEdit(tempFields));
            this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
        }
    },

    updateMyDoctorsAfterSavingNew(data) {
        var tempMyDoctor = (JSON.parse(JSON.stringify(this.props.myDoctors)));
        tempMyDoctor.unshift(data);
        this.props.dispatch(setMyDocsCreator(tempMyDoctor));

        var tempDocOptions = (JSON.parse(JSON.stringify(this.props.optionsDoctors)));
        tempDocOptions.push({
            value: data.doctor_id, label: data.firstName + ' ' + data.lastName
        });
        this.props.dispatch(setWrongFieldsInNewDoctor({
            firstNameWrong: true, lastNameWrong: true, nifWrong: true, priceWrong: true,
            descriptionWrong: true, startedWorkingWrong: true, servicesWrong: true,
            educationWrong: true
        }));
        this.props.dispatch(setDocOptionsCreator(tempDocOptions));
        this.props.dispatch(setNewDoctor(EMPTY_DOCTOR));
    },

    checkBeforeSave: function () {
        if (!this.props.isEditModule) {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
        }
        else {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
        }
        for (var key in tempFieldsState) {
            console.log("Current key ", key, tempFieldsState[key]);
            if (tempFieldsState[key]) {
                console.log("Found wrong key", key, tempFieldsState[key]);
                return false;
            }
        }
        return true;
    },

    handleSaveButtonClick: function (event) {
        console.log("handleSaveButtonClick", event);
        event.preventDefault();

        if (!this.checkBeforeSave()) {
            showMessage('fail', 'Error', ['Please check entered data']);

            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Error, please check entered data"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: this.props.data.doctorprofile_id == undefined ? "/api/createDoctor" :
                "/api/saveDoctor", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.props.data), cache: false,
            success: function (data) {
                hideSpinner();
                showMessage('success', 'Success', ['Doctor saved successfully']);
                if (this.props.data.doctorprofile_id == undefined) {
                    this.updateMyDoctorsAfterSavingNew(data);
                }
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Error', ['Please login first']);
                        break;
                    default:
                        showMessage('fail', 'Error',
                            ['Error saving doctor details', 'Please try' + ' again later']);
                }
            }.bind(this)
        });
    },

    render: function () {
        console.log('wrong fields in doctor: ', this.props.wrongFields);

        return (
            <form className="form form--doctors-page">
                <button type="reset" className="cancel">
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span onClick={this.props.handleShowClick}>{this.props.hideFormSign}</span>
                </button>
                <fieldset>
                    <legend className="form__header">
                        <span>Doctor information</span>
                        {this.props.isEditModule ?
                            <button type="button" className="edit edit--cancel"
                                    onClick={showMessage.bind(null, 'confirm', 'Eliminar medico?', 'Are you sure?')}>
                                <i className="fa fa-trash"
                                   aria-hidden="true"></i>Tirar
                                médico
                            </button> : ''}
                    </legend>

                    {this.props.children}

                    <div className="form__item form__item--image">
                        <label>Imagem</label>
                        <span className="no-image">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>
                        <img className="invisible" src={USER_PIC_PATH+this.props.data.image}
                             alt="Imagem"
                             width="70"
                             height="70"/>

                        <div className="upload-image">
                            <input type="file" id="2" accept="image/gif, image/jpeg, image/png"
                                   onChange={this.onFileChange}/>
                            <label htmlFor="2"><i className="fa fa-pencil" aria-hidden="true"></i>Escolher
                                imagem</label>
                            {this.state.logoName === undefined ? "" :
                                <ImageName logoName={this.state.logoName}/>}
                        </div>
                    </div>

                    <div className="form__options">

                        <div className="form__item">
                            <input type="checkbox" id={"check1"+this.props.data.doctorprofile_id}
                                   name="doctor-form-checkbox"
                                   checked={this.props.data.home}
                                   onChange={this.addBooleanField.bind(this, 'home')}/>
                            <label htmlFor={"check1"+this.props.data.doctorprofile_id}>Atendimento
                                ao
                                domicilio</label>
                        </div>

                        <div className="form__item">
                            <input type="checkbox" id={"check22"+this.props.data.doctorprofile_id}
                                   name="doctor-form-checkbox"
                                   checked={this.props.data.kids}
                                   onChange={this.addBooleanField.bind(this, 'kids')}/>
                            <label htmlFor={"check22"+this.props.data.doctorprofile_id}>Para
                                criancas</label>
                        </div>

                    </div>

                    <div
                        className={this.props.wrongFields.specialities?"form__item invalid-input":"form__item"}>
                        <label>Especialidade</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsSpec}
                                onChange={this.updateSpecValue}
                                searchable={this.state.searchable}
                                placeholder="enter speciality"/>

                        {this.renderSelectedSpecs(this.props.data.specialities)}

                    </div>

                    <div
                        className={this.props.wrongFields.description?"form__item invalid-input":"form__item"}>
                        <label htmlFor="3">Informação</label>
                        <textarea id="3"
                                  value={this.props.data.description}
                                  onChange={this.checkAndAddFieldToDoctor.bind(this, 'description')}></textarea>
                    </div>

                    <div
                        className={this.props.wrongFields.startedWorking?"form__item invalid-input":"form__item"}>
                        <label>Esperiência</label>
                        <input type="text"
                               value={this.props.data.startedWorking}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'startedWorking')}/>
                    </div>

                    <div
                        className={this.props.wrongFields.services?"form__item invalid-input":"form__item"}>
                        <label>Servicos</label>
                        <input type="text"
                               value={this.props.data.services}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'services')}/>
                    </div>

                    <div
                        className={this.props.wrongFields.education?"form__item invalid-input":"form__item"}>
                        <label>Formação</label>
                        <input type="text"
                               value={this.props.data.education}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'education')}/>
                    </div>

                    <div
                        className={this.props.wrongFields.price?"form__item invalid-input":"form__item"}>
                        <label>Preço</label>
                        <input type="text"
                               value={this.props.data.price}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'price')}/>
                    </div>

                    <div className="form__item">
                        <label>Estado</label>

                        <div className="form__options form__options--radio">
                            <div className="form__item">
                                <input type="radio" id="radio1" name="superuser-form-radio"
                                       checked={this.props.data.state.type !='ACTIVE'}
                                       onChange={this.addBooleanField.bind(this, 'stateNotActive')}/>
                                <label htmlFor="radio1">Inactiva</label>
                            </div>
                            <div className="form__item">
                                <input type="radio" id="radio2" name="superuser-form-radio"
                                       checked={this.props.data.state.type ==='ACTIVE'}
                                       onChange={this.addBooleanField.bind(this, 'stateActive')}/>
                                <label htmlFor="radio2">Ativa</label>
                            </div>
                        </div>
                    </div>
                </fieldset>

                <input type="checkbox" id={'show-edit-vacation-1-'+this.props.data.doctorprofile_id}
                       className="show-input show-input--vacation"/>
                <label htmlFor={'show-edit-vacation-1-'+this.props.data.doctorprofile_id}
                       className="show-label show-label--vacation"></label>
                <VacationsComponent {...this.props}/>

                <input type="checkbox" id={'show-edit-schedule-1-'+this.props.data.doctorprofile_id}
                       className="show-input show-input--schedule"/>
                <label htmlFor={'show-edit-schedule-1-' + this.props.data.doctorprofile_id}
                       className="show-label show-label--schedule"></label>
                <Horario
                    {...this.props}/>

                <button className="btn form__btn"
                        onClick={this.handleSaveButtonClick}>
                    <div>{this.props.saveButtonName}</div>
                </button>

            </form>
        );
    }
});

module.exports = DoctorEditSharedComponent;
