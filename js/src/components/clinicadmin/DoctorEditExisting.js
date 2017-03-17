var React = require('react');
var Select = require('react-select');
import DoctorAddAndEditShared from './DoctorAddAndEditShared.js'

import {setEditDoctorFlag, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './Actions.js'
import {hideMessage, showMessage, showSpinner, hideSpinner} from './Utils.js'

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
                        <span className="doctor__additional-value">{new Date().getFullYear()
                        - this.props.data.startedWorking} anos</span>
                    </div>
                    <div className="doctor__additional">
                        <span>Preço</span>
                        <span
                            className="doctor__additional-value">{this.props.data.price.toFixed(2)} &euro;</span>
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
        showSpinner();
        $.ajax({
            url: "/api/getDoctorProfileDetails?doctorProfile_id="
            + this.props.data.doctorprofile_id, dataType: 'json', cache: false,
            success: function (data) {
                var dataWithIntervals = this.markWhichIntervalsAreOfThisDoctorProfile(data);
                this.props.dispatch(setDoctorEdit(dataWithIntervals));
                this.props.dispatch(setEditDoctorFlag(this.props.data.doctorprofile_id));
                hideSpinner();
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                //console.error(this.props.url, status, err);
            }.bind(this)
        });
    },

    handleEditClick: function () {
        if (this.props.doctorEditFlag === this.props.data.doctorprofile_id) {
            hideMessage('confirm');
            this.props.dispatch(setEditDoctorFlag(-1));
            this.props.dispatch(setDoctorEdit({
                specialities: [], doctorprofile_id: "", firstName: "", lastName: "", courses: "",
                education: "", services: "", "schedule": {
                    "schedule_id": null, "clinic": null, "doctor": null, "created": null,
                    "startingFrom": null, "validity": null, "days": []
                }, vacations: [], startedWorking: "", description: "", price: "", stateName: ""
            }));
        }
        else {
            this.getDoctorProfileDetails();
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
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/deleteDoctor?doctorProfile_id=" + id, dataType: 'json', headers: {
                'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
            }, type: 'DELETE', cache: false, success: function (data) {
                hideSpinner();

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
                hideSpinner();
                hideMessage('confirm');
                showMessage('fail', 'Failed to delete the doctor', 'Try again later');
                this.setState({
                    deletedError: true, justDeleted: true, deletedMessages: err
                });
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    render: function () {

        return (
            this.props.doctorEditFlag === this.props.data.doctorprofile_id ?
                <DoctorAddAndEditShared handleShowClick={this.handleEditClick}
                    {...this.props}
                                  data={this.props.doctorEdit}
                                  dispatch={this.props.dispatch}
                                  doctorEditFlag={this.props.doctorEditFlag}
                                  specialitiesOptions={this.props.specialitiesOptions}
                                  saveButtonName="Guardar"
                                  hideFormSign="Hide form and reset changes"
                                  isEditModule={true}
                                  wrongFields={this.props.wrongFieldsInEditDoctor}>
                    <div className="form__item form__item--name">
                        <label>Nome do médico</label>
                        <span
                            className="form__value">{this.props.data.firstName} {this.props.data.lastName}</span>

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

                </DoctorAddAndEditShared> :
                <MyDoctor handleEditClick={this.handleEditClick} {...this.props}/>
        );
    }
});

module.exports = MyDoctorContainer;
