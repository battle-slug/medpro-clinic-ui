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
                <div className="consult-block consult-block--client">
                    <div className="consult__item">{this.props.data.patient.name}</div>
                    <div className="consult__additional">{this.props.data.patient.email}</div>
                    <div className="consult__additional">t: {this.props.data.patient.phone}</div>
                </div>
                <div className="consult-block">
                    <div className="consult__item"><span>{moment.utc(this.props.data.startTime).format('DD/MM/YYYY')}</span><span
                        className="consult__time">{moment.utc(this.props.data.startTime).format('HH:mm')}</span></div>

                </div>
                <div className="consult-block consult-block--edit">
                    <a className="edit" onClick={this.props.handleEditClick}><i className="fa fa-pencil"
                                                                                aria-hidden="true"></i>Ver e alterar
                        dados</a>
                </div>
            </section>
        );
    }
});


var ExistingAppointmentContainer = React.createClass({


    getInitialState: function () {
        return ({})
    },


    handleEditClick: function () {
        //console.log('handleEditClick, this.props.data.id ', this.props.data.id);
        if (this.props.editAppointmentFlag === this.props.data.id) {
            this.props.dispatch(setEditAppointmentFlag(-1));
            this.props.dispatch(setEditAppointment(EMPTY_EDIT_APPOINTMENT));
        } else {
            this.props.dispatch(setEditAppointmentFlag(this.props.data.id));
        }
    },

    render: function () {
        return (
            this.props.editAppointmentFlag === this.props.data.id ?
                <AppointmentEditSharedComponent
                    handleAddClick={this.handleEditClick}
                    {...this.props}
                    currentAppointmentId={this.props.data.id}
                    data={this.props.editAppointment}
                    /> :
                <ExistingAppointment handleEditClick={this.handleEditClick} {...this.props}/>
        )
    }
});


module.exports = ExistingAppointmentContainer;
