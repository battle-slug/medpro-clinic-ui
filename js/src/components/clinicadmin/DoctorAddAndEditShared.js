var React = require('react');
var Select = require('react-select');
var DOMPurify = require('dompurify');
var moment = require('moment');
require('moment/locale/pt');

import Horario from './Schedule.js'
import VacationsComponent from './Vacations.js'
import {setServices,setSelectedSpecs,setDescription,setStartedWorking,setPrice, setAddDoctor, setNewDoctor, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './Actions.js'
import {Validator} from './Validator.js';
import {USER_PIC_PATH} from './EnvVariables.js'
import {showSpinner, hideSpinner, showMessage, hideMessage, intersperse, charactersLeft} from './utils.js';
import {SANITIZING_ERROR, NEW_DOCTOR_NAME_ERROR, NIF_ERROR, NOT_EMPTY_TEMPLATE, ARRAY_NOT_EMPTY_TEMPLATE} from './ValidationErrors.js';
import {EMPTY_DOCTOR, EMPTY_SCHEDULE, TEXTAREA_MAX_VALUE} from './constants.js';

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
            searchable: true,
            multi: true,
            saveMessages: [],
            insuranceCompanies: [],
            specialities: [],
            schedule: EMPTY_SCHEDULE,
            month: moment(),
            selectedDate: moment().startOf("day"),
            hours: []
        })
    },

    getCalendarData: function (schedule, vacations, month, year) {
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/getProspectSchedule?month=" + month + "&year=" + year,
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify({schedule: schedule, vacations: vacations}),
            cache: false,
            success: function (data) {
                //el.classList.add("invisible");
                // console.log("Received new schedule from the server", data);
                this.setState({
                    schedule: data,
                    hours: this.state.selected == undefined ? [] : data[this.state.selected.date() - 1].spans
                });
                console.log('getCalendarData success');
            }.bind(this),
            error: function (xhr, status, err) {
                //el.classList.add("invisible");
                //for (var key in err) {
                //console.log('getCalendarData failure', xhr, status, err);
                showMessage('fail', "Falha na obtenção do cronograma", ['Por favor, tente novamente mais tarde.']);
                this.setState({schedule: [], hours: []});
            }.bind(this)
        });

    },

    selectDate: function (day) {
        this.setState({month: day.date, selectedDate: day.date, hours: day.hours});
    },

    componentDidMount: function () {
        this.prepareSelects();
        this.getCalendarData(this.props.data.schedule, this.props.data.vacations, this.state.month.month(), this.state.month.year())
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
        return <div className="chosen-specs">{nodes.length === 0 ? 'Nada escolhida' :
            nodes}</div>;
    },

    // Function for preparing list for selects. If an item is part of the clinic then
    // it should not appear in select list and be accessible for selecting, otherwise
    // the user can try to select already selected item which is very confusing.
    prepareSelects: function () {
        //// Take actual list of all items.
        //var tempInsurance = JSON.parse(JSON.stringify(this.props.insuranceCompaniesOptions));
        //// Iterate through the list of items
        //for (var i = tempInsurance.length - 1; i > -1; i--) {
        //    // and try to find each of them in the corresponding list of the clinic.
        //    for (var j = 0; j < this.state.clinic.clinic.insuranceCompanies.length; j++) {
        //        // If found,
        //        if (tempInsurance[i].value == this.state.clinic.clinic.insuranceCompanies[j].id) {
        //            // then delete from the select list.
        //            tempInsurance.splice(i, 1);
        //            break;
        //        }
        //    }
        //}
        var tempSpecialities = JSON.parse(JSON.stringify(this.props.specialitiesOptions));
        for (var i = tempSpecialities.length - 1; i > -1; i--) {
            for (var j = 0; j < this.props.data.specialities.length; j++) {
                if (tempSpecialities[i].value
                    == this.props.data.specialities[j].speciality_id) {
                    tempSpecialities.splice(i, 1);
                    break;
                }
            }
        }
        //this.setState({
        //    insuranceCompanies: tempInsurance, specialities: tempSpecialities
        //});
        this.setState({
            specialities: tempSpecialities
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
        var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var toDelete = JSON.parse(JSON.stringify(this.props.data[mode]));

        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        tempFields[mode] = selectedOptions;

        // All the selects we have here are obligatory. That means that if any of them
        // contains no elements, the field should be marked as wrong.
        if (selectedOptions.length === 0) {
            tempWrongFields[mode] = "Specialities: " + ARRAY_NOT_EMPTY_TEMPLATE;
        }
        else {
            tempWrongFields[mode] = false;
        }

        if (!this.props.isEditModule) {
            this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
            this.props.dispatch(setNewDoctor(tempFields));
        }
        else {
            this.props.dispatch(setDoctorEdit(tempFields));
            this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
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
                // console.log('found to delete ', id);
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
        if (tempValue !== 'all' && !this.valueExists(this.props.data[fieldName], tempValue,
                fieldName)) {

            var optionName = this.getOptionName(tempValue, fieldName);

            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue, specName: optionName
            } : {id: tempValue, name: optionName};

            var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
            var tempWrongFields = (JSON.parse(JSON.stringify(this.props.wrongFields)));

            // if a value selected then at least one item is selected and field should
            // not longer be marked as wrong.
            tempWrongFields[fieldName] = false;
            tempFields[fieldName].push(newOption);

            // Remove from the corresponding list of items accessible for selecting.
            var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
                newValue, 'options');

            this.setState({
                [fieldName]: tempOptions
            });

            if (!this.props.isEditModule) {
                this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
                this.props.dispatch(setNewDoctor(tempFields));
            }
            else {
                this.props.dispatch(setDoctorEdit(tempFields));
                this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
            }
        }
    },

    getBase64Image: function (imgElem, callback) {
        var reader = new FileReader();
        reader.addEventListener("load", function () {
            callback(reader.result);
        }, false);
        reader.readAsDataURL(imgElem);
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

    setStateCallback: function (object) {
        this.setField('imageBase64', false, object);
    },

    checkAndAddFieldToDoctor(fieldName, event) {
        var value = String(event.target.value);
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined.
        var validationResult = Validator[fieldName](value);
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
            default:
                this.setField(fieldName, false, value);
        }
    },

    setField: function (fieldName, wrong, value) {
        // console.log('setField ', fieldName, wrong, value);
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var tempFields = (JSON.parse(JSON.stringify(this.props.data)));

        if (fieldName === 'state') {
            tempFields.state.type = value;
        }
        else {
            tempWrongFields[fieldName] = wrong;
            tempFields[fieldName] = value;
        }
        // console.log('setField ', tempWrongFields, tempFields);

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
        this.props.dispatch(setWrongFieldsInNewDoctor({}));
        this.props.dispatch(setDocOptionsCreator(tempDocOptions));
        this.props.dispatch(setNewDoctor(EMPTY_DOCTOR));
    },

    validateAllFieldsBeforeSaving: function (errors, tempWrongFields) {
        // The fields in name part should only be validated if it's a new doctor, because
        // they only appear when a new doctor added.
        var requiredFieldsInName = ['firstName', 'lastName', 'nif'];
        if (!this.props.isEditModule && (this.props.data.doctor_id == undefined
            || !this.props.data.doctor_id.length === 0 )) {
            for (var i = 0; i < requiredFieldsInName.length; i++) {
                var error = Validator[requiredFieldsInName[i]](this.props.data[requiredFieldsInName[i]]);
                if (error) {
                    tempWrongFields[requiredFieldsInName[i]] = error;
                    errors.push(error);
                }
                else {
                    tempWrongFields[requiredFieldsInName[i]] = false;
                }
            }
        }

        var requiredFields = ['specialities', 'startedWorking', 'price'];
        for (var i = 0; i < requiredFields.length; i++) {
            var error = Validator[requiredFields[i]](this.props.data[requiredFields[i]]);
            if (error) {
                tempWrongFields[requiredFields[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields[requiredFields[i]] = false;
            }
        }
    },

    sanitizeAllFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['firstName', 'lastName', 'nif', 'description', 'startedWorking',
            'services', 'education', 'price'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            console.log('Sanitizing field ', fieldName);
            var value = this.props.data[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                console.log('value: ', value, 'sanitizedValue: ', sanitizedValue);
                var sanitizingError = sanitizedValue != value ? SANITIZING_ERROR : false;
                console.log('sanitizingError: ', sanitizingError);
                if (sanitizingError) {
                    // console.log('sanitizing error for field ', fieldName,
                    //     this.props.data[fieldName]);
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

    handleSaveButtonClick: function (event) {
        event.preventDefault();
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var errors = [];

        this.validateAllFieldsBeforeSaving(errors, tempWrongFields);
        this.sanitizeAllFieldsBeforeSaving(errors, tempWrongFields);

        if (!this.props.isEditModule) {
            this.props.dispatch(setWrongFieldsInNewDoctor(tempWrongFields));
        }
        else {
            this.props.dispatch(setWrongFieldsInEditDoctor(tempWrongFields));
        }

        if (errors.length > 0) {
            showMessage('fail', 'Erro', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();

        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: this.props.data.doctorprofile_id == undefined ? "/api/createDoctor" :
                "/api/saveDoctor", headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST', data: JSON.stringify(this.props.data), cache: false,
            success: function (data) {
                hideSpinner();
                showMessage('success', 'Sucesso', ['Perfil do medico foi salvo com sucesso']);
                if (this.props.data.doctorprofile_id == undefined) {
                    this.updateMyDoctorsAfterSavingNew(data);
                }
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Erro', ['Faça o login primeiro para concluir a operação']);
                        break;
                    default:
                        showMessage('fail', 'Erro',
                            ['Falha ao salvar o perfil do médico', 'Por favor, tente novamente mais tarde.']);
                }
            }.bind(this)
        });
    },

    render: function () {
        return (
            <form className="form form--doctors-page">
                <button type="reset" className="cancel">
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span onClick={this.props.handleShowClick}>{this.props.hideFormSign}</span>
                </button>
                <fieldset>
                    <legend className="form__header">
                        <span>Informação do médico</span>
                        {this.props.isEditModule ?
                            <button type="button" className="edit edit--cancel"
                                    onClick={showMessage.bind(null, 'confirm', 'Eliminar medico?', 'Tem certeza de que deseja excluir esta médico?')}>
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
                            <label htmlFor={"check2"+this.props.data.doctorprofile_id}>Para
                                criancas</label>
                        </div>

                    </div>

                    <div
                        className={this.props.wrongFields.specialities?"form__item invalid-input":"form__item"}>
                        <label>Especialidade</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.state.specialities}
                                onChange={this.updateSelectedValues.bind(this, "specialities")}
                                searchable={this.state.searchable}
                                placeholder="Comece a digitar para pesquisar"/>

                        {this.renderSelectedOptions("specialities", this.props.data.specialities)}

                    </div>

                    <div className={this.props.wrongFields.description?"form__item form__item--textarea invalid-input":"form__item form__item--textarea"}>
                        <div className="form__counter">
                          <span>Pode inserir mais {charactersLeft(this.props.data.description)} caracteres</span>
                        </div>
                        <label htmlFor="info">Informação</label>
                        <textarea id="info"
                                  value={this.props.data.description}
                                  maxLength={TEXTAREA_MAX_VALUE}
                                  onChange={this.checkAndAddFieldToDoctor.bind(this, 'description')}></textarea>
                    </div>

                    <div
                        className={this.props.wrongFields.startedWorking?"form__item invalid-input":"form__item"}>
                        <label htmlFor="started-working">Esperiência</label>
                        <input type="text"
                               id="started-working"
                               value={this.props.data.startedWorking}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'startedWorking')}/>
                    </div>

                    <div
                        className={this.props.wrongFields.services?"form__item invalid-input":"form__item"}>
                        <label htmlFor="services">Servicos</label>
                        <input type="text"
                               id="services"
                               value={this.props.data.services}
                               onChange={this.checkAndAddFieldToDoctor.bind(this, 'services')}/>
                    </div>

                    <div
                        className={this.props.wrongFields.education?"form__item invalid-input":"form__item"}>
                        <label htmlFor="education">Formação</label>
                        <input type="text"
                               id="education"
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
                                <input type="radio" id="inactive" name="superuser-form-radio"
                                       checked={this.props.data.state.type !='ACTIVE'}
                                       onChange={this.addBooleanField.bind(this, 'stateNotActive')}/>
                                <label htmlFor="inactive">Inactiva</label>
                            </div>
                            <div className="form__item">
                                <input type="radio" id="active" name="superuser-form-radio"
                                       checked={this.props.data.state.type ==='ACTIVE'}
                                       onChange={this.addBooleanField.bind(this, 'stateActive')}/>
                                <label htmlFor="active">Ativa</label>
                            </div>
                        </div>
                    </div>
                </fieldset>

                <input type="checkbox" id={'show-edit-vacation-1-'+this.props.data.doctorprofile_id}
                       className="show-input show-input--vacation"/>
                <label htmlFor={'show-edit-vacation-1-'+this.props.data.doctorprofile_id}
                       className="show-label show-label--vacation"></label>
                <VacationsComponent
                    getCalendarData = {this.getCalendarData}
                    month={this.state.month}
                    {...this.props}/>

                <input type="checkbox" id={'show-edit-schedule-1-'+this.props.data.doctorprofile_id}
                       className="show-input show-input--schedule"/>
                <label htmlFor={'show-edit-schedule-1-' + this.props.data.doctorprofile_id}
                       className="show-label show-label--schedule"></label>
                <Horario getCalendarData={this.getCalendarData}
                         schedule={this.state.schedule}
                         hours={this.state.hours}
                         selected={this.state.selected}
                         month={this.state.month}
                         selectedDate={this.state.selectedDate}
                         selectDate={this.selectDate}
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
