/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
import MyDoctorAddShared from './MyDoctorEditSharedComponent.js'

import {setEditDoctorFlag, setDoctorEdit} from './actions.js'


var MyDoctor = React.createClass({

    render: function () {
        return (
            <div className="doctor">
                <div className="doctor__image">
                    <img src={'resources/pics/' + this.props.data.image + '.png'} alt="Doctor's name"
                         title="Doctor's name" width="90"
                         height="90"/>
                </div>
                <div className="doctor-block">

                    <h2 className="doctor__name"><span>{this.props.data.firstName} {this.props.data.lastName}</span>

                        <div className="rating">
                            <div className="rating-block">
                                <sup className="rating__name">Rating</sup>
                                <span className="rating__value">{this.props.data.rating}</span>
                                <sup className="rating__overall">/10</sup>
                            </div>
                            <div className="rating-block">
                                <sup className="rating__name">Avaliações</sup>
                                <span className="rating__value">{this.props.data.reviewsNumber}</span>
                            </div>
                        </div>


                    </h2>

                    <div className="doctor__specs">{this.props.data.specialitiesInString}</div>
                    <div className="doctor__describe"> {this.props.data.description}</div>
                    <div className="doctor__experience">
                        esperiência {new Date().getFullYear() - this.props.data.startedWorking}
                        anos
                    </div>
                    <div className="doctor__price">Preço:<span>{this.props.data.price.toFixed(2)} &euro;</span></div>
                    <a className="edit" onClick={this.props.handleEditClick}><i className="fa fa-pencil"
                                                                                aria-hidden="true"></i>Editar
                    </a>

                </div>
            </div>
        );
    }
});


var MyDoctorContainer = React.createClass({

    getInitialState: function () {
        return ({
            edit: false
        })
    },

    getDoctorSpecialities: function () {
        $.ajax({
            url: "/api/getDoctorSpecialitiesList?doctorProfile_id=" + this.props.data.doctorprofile_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.data)));
                tempEditDoctor.specialities = data;
                this.props.dispatch(setDoctorEdit(tempEditDoctor));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getAllIntervals: function () {
        $.ajax({
            url: "/api/getIntervalsByDoctorId?doctor_id=" + this.props.data.doctor_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.data)));
                tempEditDoctor.allIntervals = data;
                this.props.dispatch(setDoctorEdit(tempEditDoctor));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getSchedule: function () {
        $.ajax({
            url: "/api/getProfileSchedule?doctor_id=" + this.props.data.doctor_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.data)));
                tempEditDoctor.schedule = data;
                this.props.dispatch(setDoctorEdit(tempEditDoctor));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getDoctorProfileDetails: function () {
        $.ajax({
            url: "/api/getDoctorProfileDetails?doctorProfile_id=" + this.props.data.doctorprofile_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.props.dispatch(setDoctorEdit(data));
                var el = document.getElementById("spinner");
                el.classList.add("invisible");
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    handleEditClick: function () {
        if (this.props.doctorEditFlag === this.props.data.doctorprofile_id) {
            this.props.dispatch(setEditDoctorFlag(-1));
            this.props.dispatch(setDoctorEdit({
                specialities: [],
                doctorprofile_id: "",
                firstName: "",
                lastName: "",
                courses: "",
                education: "",
                services: "",
                startedWorking: "",
                description: "",
                price: "",
                stateName: ""
            }));
        } else {

            var el = document.getElementById("spinner");
            el.classList.remove("invisible");
            this.props.dispatch(setEditDoctorFlag(this.props.data.doctorprofile_id));
            this.getDoctorProfileDetails();
            el.classList.add("invisible");
        }
    },

    render: function () {
        var isEditModule = true;
        return (
            this.props.doctorEditFlag === this.props.data.doctorprofile_id ?
                <MyDoctorAddShared handleShowClick={this.handleEditClick} data={this.props.doctorEdit}
                                   dispatch={this.props.dispatch} doctorEditFlag={this.props.doctorEditFlag}
                                   optionsSpec={this.props.optionsSpec} doctorEdit={this.props.doctorEdit}
                                   newDoctor={this.props.newDoctor}
                                   saveButtonName="Guardar" hideFormSign="Hide form and reset changes"
                                   isEditModule={isEditModule}>


                    <div className="medicos-form__item medicos-form__name">
                        <label>{this.props.data.firstName} {this.props.data.lastName}</label>

                        <div className="edit"><i className="fa fa-trash" aria-hidden="true"></i>Tirar médico</div>
                        <div className="rating">
                            <div className="rating-block">
                                <sup className="rating__name">Rating</sup>
                                <span className="rating__value">{this.props.data.rating}</span>
                                <sup className="rating__overall">/10</sup>
                            </div>
                            <div className="rating-block">
                                <sup className="rating__name">Avaliações</sup>
                                <span className="rating__value">{this.props.data.reviewsNumber}</span>
                            </div>
                        </div>
                    </div>

                </MyDoctorAddShared> :
                <MyDoctor handleEditClick={this.handleEditClick} {...this.props}/>
        );
    }
});

module.exports = MyDoctorContainer;