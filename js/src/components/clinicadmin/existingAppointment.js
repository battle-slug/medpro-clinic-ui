var React = require('react');
var ReactDOM = require('react-dom');
var moment = require('moment');
import {setShowAddAppointmentFlag, setEditAppointmentFlag, setEditAppointment} from './actions.js'
import AppointmentEditSharedComponent from './appointmentEditSharedComponent.js'
import {EMPTY_EDIT_APPOINTMENT} from './constants.js'
import {mapStateToProps} from './mapstatetoprops.js';
import {removeBusyFromChosenDate} from './utils.js'

var ExistingAppointment = React.createClass({

    findDoctorsName: function (doctorProfileId) {
        for (var i = 0; i < this.props.optionsDoctors.length; i++) {
            if (this.props.optionsDoctors[i].value === doctorProfileId) {
                return this.props.optionsDoctors[i].label
            }
            ;
        }

    },

    render: function () {
        return (
            <section className="consult">
                <div className="consult-block">
                    <div className="consult__item">{this.findDoctorsName(this.props.data.doctorProfileId)}</div>
                    <div className="consult__additional"></div>
                </div>
                <div className="consult-block">
                    <div className="consult__item">{this.props.data.patient.name}</div>
                    <div className="consult__additional">{this.props.data.patient.email}</div>
                    <div className="consult__additional">t: {this.props.data.patient.phone}</div>
                </div>
                <div className="consult-block">
                    <div className="consult__item">{moment(this.props.data.startTime).format('DD/MM/YYYY')}</div>
                    <div className="consult__additional"></div>
                </div>
                <div className="consult-block">
                    <div className="consult__item">{moment(this.props.data.startTime).format('HH:mm')}</div>
                    <div className="consult__additional"></div>
                </div>
                <a className="edit" onClick={this.props.handleEditClick}><i className="fa fa-pencil"
                                                                            aria-hidden="true"></i>See complete and
                    Alterar consulta</a>
            </section>
        );
    }
});


var ExistingAppointmentContainer = React.createClass({


    getInitialState: function () {
        return ({})
    },

    addBirthDateOnFirstRender: function (data) {
        var m = moment(data.patient.birthDate).format("DD/MM/YYYY");

        data.patient.birthDate = m;

        return data
    },

    getAppointmentDetails: function () {
        $.ajax({
            url: "/api/getAppointmentDetails?id=" + this.props.data.id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.props.dispatch(setEditAppointment(this.addBirthDateOnFirstRender(data)));
                this.getInitialCalendarData(data.doctorProfileId, data.startTime, this.props.dispatch);
                var el = document.getElementById("spinner");
                el.classList.add("invisible");
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getInitialCalendarData: function (doctorProfileId, startTime, callback1) {
        console.log('startTime', startTime);
        var appDate = moment(startTime);
        console.log('appDate', appDate);
        $.ajax({
            url: "/api/getSchedule?doctorProfileId=" + doctorProfileId + "&month=" + appDate.month() + "&year=" + appDate.year(),
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json'
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                // We need to set busy = true for the appointment time in the schedule to be able mark it chosen and
                // make it available for re-choose in the Calendar.
                var dataWithCorrectedBusy = removeBusyFromChosenDate(data, appDate);
                this.setState({
                    month: appDate,
                    schedule: dataWithCorrectedBusy,
                    hours: data[appDate.format('DD') - 1].spans,
                    selectedDate: moment(appDate).startOf("day"),
                    selectedTime: moment(appDate).format('HH:mm')
                });
                callback1(setEditAppointmentFlag(this.props.data.id))
            }.bind(this),
            error: function (xhr, status, err) {
                var node = document.createElement("LI");
                var textnode = document.createTextNode("Error getting schedule");
                node.appendChild(textnode);
                document.getElementById("alert-fail-messages").appendChild(node);
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
                console.error(this.props.url, status, err.toString());
                this.setState({schedule: EMPTY_SCHEDULE, hours: [], selectedTime: undefined, selectedDate: undefined});
            }.bind(this)
        });
    },



    handleEditClick: function () {
        console.log('handleEditClick, this.props.data.id ', this.props.data.id);
        if (this.props.editAppointmentFlag === this.props.data.id) {
            this.props.dispatch(setEditAppointmentFlag(-1));
            this.props.dispatch(setEditAppointment(EMPTY_EDIT_APPOINTMENT));
        } else {
            this.getAppointmentDetails();
        }
    },

    render: function () {

        return (
            this.props.editAppointmentFlag === this.props.data.id ?
                <AppointmentEditSharedComponent
                    handleAddClick={this.handleEditClick}
                    {...this.props}
                    data={this.props.editAppointment}
                    schedule={this.state.schedule}
                    selectedTime={this.state.selectedTime}
                    hours={this.state.hours}
                    month={this.state.month}
                    selectedDate={this.state.selectedDate}
                    /> :
                <ExistingAppointment handleEditClick={this.handleEditClick} {...this.props}/>
        )
    }
});


module.exports = ExistingAppointmentContainer;
