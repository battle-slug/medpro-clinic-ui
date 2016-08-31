/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
import MyDoctorAddShared from './MyDoctorEditSharedComponent.js'

import {setEditDoctorFlag, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './actions.js'
import {hideMessage, showMessage} from './utils.js'

var MyDoctor = React.createClass({

    render: function () {
        return (
            <article className="doctor">
                <div className="doctor__image">
                    <img src={'/resources/pics/' + this.props.data.image + '.png'}
                         alt="Doctor's name"
                         title="Doctor's name" width="90"
                         height="90"/>
                </div>
                <div className="doctor-block">
                    <div className="doctor-title">
                        <h2 className="doctor__name">
                            <span>{this.props.data.firstName} {this.props.data.lastName}</span>
                        </h2>

                        <div className="rating">
                            <div className="rating-block">
                                <span className="rating__name">Rating</span>
                                <span className="rating__value">{this.props.data.rating}</span>
                                <span className="rating__overall">/10</span>
                            </div>
                            <div className="rating-block">
                                <span className="rating__name">Avaliações</span>
                                <span
                                    className="rating__value">{this.props.data.reviewsNumber}</span>
                            </div>
                        </div>
                    </div>
                    <div className="doctor__specs">{this.props.data.specialitiesInString}</div>
                    <div className="doctor__describe"> {this.props.data.description}</div>
                    <div className="doctor__experience">
                        esperiência {new Date().getFullYear() - this.props.data.startedWorking} anos
                    </div>
                    <div className="doctor__price">
                        Preço:<span>{this.props.data.price.toFixed(2)} &euro;</span></div>
                    <a className="edit" onClick={this.props.handleEditClick}><i
                        className="fa fa-pencil"
                        aria-hidden="true"></i>Editar
                    </a>

                </div>
            </article>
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

        render: function () {
            var isEditModule = true;
            return (
                this.props.doctorEditFlag === this.props.data.doctorprofile_id ?
                    <MyDoctorAddShared handleShowClick={this.handleEditClick}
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


                        <div className="doctor-form__item doctor-form__name">
                            <label>{this.props.data.firstName} {this.props.data.lastName}</label>
                            <a className="edit"
                               onClick={showMessage.bind(null, 'confirm', 'Eliminar medico?', 'Are you sure?')}><i
                                className="fa fa-trash"
                                aria-hidden="true"></i>Tirar
                                médico
                            </a>

                            <div className="rating">
                                <div className="rating-block">
                                    <span className="rating__name">Rating</span>
                                    <span className="rating__value">{this.props.data.rating}</span>
                                    <span className="rating__overall">/10</span>
                                </div>
                                <div className="rating-block">
                                    <span className="rating__name">Avaliações</span>
                                    <span
                                        className="rating__value">{this.props.data.reviewsNumber}</span>
                                </div>
                            </div>
                        </div>

                    </MyDoctorAddShared> :
                    <MyDoctor handleEditClick={this.handleEditClick} {...this.props}/>
            );
        }
    });

module.exports = MyDoctorContainer;