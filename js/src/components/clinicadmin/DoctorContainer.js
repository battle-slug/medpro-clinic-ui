var React = require('react');
var Select = require('react-select');
import DoctorEditShared from './DoctorEditSharedComponent.js'

import {setEditDoctorFlag, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './Actions.js'
import {hideMessage, showMessage} from './Utils.js'

var MyDoctor = React.createClass({

    render: function () {
        return (
            <li className="doctor__item">
                <div className="doctor__image">
                    <img src={'/images/person/' + this.props.data.image + '.png'}
                         alt="Doctor's name"
                         title="Doctor's name" width="115"
                         height="115"/>
                </div>
                <div className="doctor__block">
                    <div className="doctor__title">
                        <h2 className="doctor__name">
                            <span>{this.props.data.firstName} {this.props.data.lastName}</span>
                        </h2>

                        <div className="rating">
                            <div className="rating__block">
                                <span className="rating__name">Rating</span>
                                <span className="rating__value">{this.props.data.rating}</span>
                                <span className="rating__overall">5</span>
                            </div>
                            <div className="rating__block">
                                <span className="rating__name">Avaliações</span>
                                <span
                                    className="rating__value">{this.props.data.reviewsNumber}</span>
                            </div>
                        </div>
                    </div>
                    <div className="doctor__specs">{this.props.data.specialitiesInString}</div>
                    <div className="doctor__describe"> {this.props.data.description}</div>
                    <div className="doctor__additional doctor__additional--experience">
      								<span>Esperiência</span>
      								<span className="doctor__additional-value">{new Date().getFullYear() - this.props.data.startedWorking} anos</span>
    							  </div>
      							<div className="doctor__additional">
      								<span>Preço</span>
      								<span className="doctor__additional-value">{this.props.data.price.toFixed(2)} &euro;</span>
      							</div>
                    <button type="button" className="edit" onClick={this.props.handleEditClick}><i
                        className="fa fa-pencil"
                        aria-hidden="true"></i>Editar
                    </button>

                </div>
            </li>
        );
    }
});

var MyDoctorContainer = React.createClass({

        getInitialState: function () {
            return ({
                edit: false, justDeleted: false, deletedError: false, deletedMessages: []
            })
        },

        componentDidMount: function () {

        },

        markWhichIntervalsAreOfThisDoctorProfile: function (data) {
            for (var i = 0; i < data.allIntervals.length; i++) {
                if (data.allIntervals[i].doctorprofile_id = data.doctorprofile_id) {
                    for (var j = 0; j < data.allIntervals[i].intervals.length; j++) {
                        data.allIntervals[i].intervals[j].doctorprofile_id = data.doctorprofile_id;
                    }
                }
            }
            return data;
        },

        getDoctorProfileDetails: function () {
            $.ajax({
                url: "/api/getDoctorProfileDetails?doctorProfile_id="
                + this.props.data.doctorprofile_id, dataType: 'json', cache: false,
                success: function (data) {
                    var dataWithIntervals = this.markWhichIntervalsAreOfThisDoctorProfile(data);
                    this.props.dispatch(setDoctorEdit(dataWithIntervals));
                    var el = document.getElementById("spinner");
                    el.classList.add("invisible");
                }.bind(this), error: function (xhr, status, err) {
                    console.error(this.props.url, status, err.toString());
                }.bind(this)
            });
        },

        handleEditClick: function () {
            if (this.props.doctorEditFlag === this.props.data.doctorprofile_id) {
                hideMessage('confirm');
                this.props.dispatch(setEditDoctorFlag(-1));
                this.props.dispatch(setDoctorEdit({
                    specialities: [], doctorprofile_id: "", firstName: "", lastName: "",
                    courses: "", education: "", services: "", "schedule": {
                        "schedule_id": null, "clinic": null, "doctor": null, "created": null,
                        "startingFrom": null, "validity": null, "days": []
                    }, vacations: [], startedWorking: "", description: "", price: "", stateName: ""
                }));
            }
            else {
                this.props.dispatch(setEditDoctorFlag(this.props.data.doctorprofile_id));
                this.getDoctorProfileDetails();
                console.log('this.props.doctorEditFlag === this.props.data.doctorprofile_id');
                //document.getElementById('confirm-text').appendChild(document.createTextNode('are'
                //    + ' you sure?'));
                //document.getElementById('confirm-header').appendChild(document.createTextNode('Eliminar medico?'));
                document.getElementById('confirm-button').addEventListener("click",
                    this.handleDeleteClick.bind(this, this.props.data.doctorprofile_id));
            }
        },

        removeDeletedFromList: function (doctor_id) {
            var tempDocOptions = (JSON.parse(JSON.stringify(this.props.optionsDoctors)));
            var tempDoctors = (JSON.parse(JSON.stringify(this.props.myDoctors)));
            console.log("tempDocOptions", tempDocOptions);
            console.log("tempDoctors", tempDoctors);
            for (var i = tempDoctors.length - 1; i >= 0; i--) {
                console.log("tempDoctors[i] ", i, " ", tempDoctors[i]);
                if (tempDoctors[i].doctorprofile_id == doctor_id) {
                    tempDoctors.splice(i, 1);
                    break;
                }
            }
            for (var i = tempDocOptions.length - 1; i >= 0; i--) {
                console.log("tempDocOptions[i] ", i, " ", tempDocOptions[i]);
                if (tempDocOptions[i].value == doctor_id) {
                    tempDocOptions.splice(i, 1);
                    break;
                }
            }
            this.props.dispatch(setDocOptionsCreator(tempDocOptions));
            this.props.dispatch(setMyDocsCreator(tempDoctors));
        },

        handleDeleteClick: function (id) {
            var el = document.getElementById("spinner");
            el.classList.remove("invisible");
            var tokenValue = $("meta[name='_csrf']").attr("content");
            $.ajax({
                url: "/api/deleteDoctor?doctorProfile_id=" + id, dataType: 'json', headers: {
                    'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
                }, type: 'DELETE', cache: false, success: function (data) {
                    el.classList.add("invisible");
                    //this.setState({
                    //    saveError: false, justSaved: true, saveMessages: data
                    //});
                    //this.setState({
                    //    deletedError: false, justDeleted: true, deletedMessages: data
                    //});
                    hideMessage('confirm');

                    this.props.dispatch(setEditDoctorFlag(-1));
                    this.props.dispatch(setDoctorEdit({
                        specialities: [], doctorprofile_id: "", firstName: "", lastName: "",
                        courses: "", education: "", services: "", "schedule": {
                            "schedule_id": null, "clinic": null, "doctor": null, "created": null,
                            "startingFrom": null, "validity": null, "days": []
                        }, vacations: [], startedWorking: "", description: "", price: "", stateName: ""
                    }));
                    this.removeDeletedFromList(id);
                }.bind(this), error: function (xhr, status, err) {
                    el.classList.add("invisible");
                    hideMessage('confirm');
                    showMessage('fail', 'Failed to delete the doctor', 'Try again later');
                    this.setState({
                        deletedError: true, justDeleted: true, deletedMessages: err
                    });
                    console.error(this.props.url, status, err.toString());
                }.bind(this)
            });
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
        console.log('setField', tempClinicFields);
        this.setState({
            wrongFields: tempWrongFields, clinic: tempClinicFields
        })
    },

    validateAllDoctorFieldsBeforeSaving: function (errors, tempWrongFields) {
        var requiredFieldsInClinic = ['commercial_name','email','nif','phone','address','schedule','regions','specialities','insuranceCompanies'];

        for (var i=0; i<requiredFieldsInClinic.length;i++) {
            var error = Constraints[requiredFieldsInClinic[i]](this.state.clinic.clinic[requiredFieldsInClinic[i]]);
            if (error) {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields.clinic[requiredFieldsInClinic[i]] = false;
            }
        }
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
            var validationResult = Constraints[fieldName](value);
        } else {
            // Don't validate current password, only new passwords.
            if (fieldName.indexOf('current') !== -1) {
                var validationResult = false;
            } else {
                var validationResult = Constraints.password(value);
            }
        }
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError?prohibitedTagsError:validationResult, value, type);
    },

        render: function () {
            var isEditModule = true;
            return (
                this.props.doctorEditFlag === this.props.data.doctorprofile_id ?
                    <DoctorEditShared handleShowClick={this.handleEditClick}
                                       data={this.props.doctorEdit}
                                       dispatch={this.props.dispatch}
                                       doctorEditFlag={this.props.doctorEditFlag}
                                       optionsSpec={this.props.optionsSpec}
                                       doctorEdit={this.props.doctorEdit}
                                       newDoctor={this.props.newDoctor}
                                       saveButtonName="Guardar"
                                       hideFormSign="Hide form and reset changes"
                                       isEditModule={isEditModule}
                                       wrongFieldsInEditDoctor={this.props.wrongFieldsInEditDoctor}
                                       wrongFieldsInNewDoctor={this.props.wrongFieldsInNewDoctor}>


                        <div className="form__item form__item--name">
                            <label>Nome do médico</label>
                            <span className="form__value">{this.props.data.firstName} {this.props.data.lastName}</span>

                            <div className="rating">
                                <div className="rating__block">
                                    <span className="rating__name">Rating</span>
                                    <span className="rating__value">{this.props.data.rating}</span>
                                    <span className="rating__overall">5</span>
                                </div>
                                <div className="rating__block">
                                    <span className="rating__name">Avaliações</span>
                                    <span
                                        className="rating__value">{this.props.data.reviewsNumber}</span>
                                </div>
                            </div>
                        </div>

                    </DoctorEditShared> :
                    <MyDoctor handleEditClick={this.handleEditClick} {...this.props}/>
            );
        }
    });

module.exports = MyDoctorContainer;
