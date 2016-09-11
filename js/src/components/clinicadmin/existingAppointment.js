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
            <li className={this.props.data.state==='ACTIVE'?"admin-list-line":"admin-list-line disabled"}>
                <div className="admin-list-block">
                    <div className="admin-list__item">{this.props.data.doctorName}</div>
                    <div className="admin-list__additional"></div>
                </div>

                <div className="admin-list-block">
                    <div className="admin-list__item">{this.props.data.patientName}</div>
                    <div className="admin-list__additional">{this.props.data.patientEmail}</div>
                    <div className="admin-list__additional">t: {this.props.data.patientPhone}</div>
                </div>

                <div className="admin-list-block">
                    <div className="admin-list__item">
                        <span>{moment.utc(this.props.data.startTime).format('DD/MM/YYYY')}</span>
                        <span>{moment.utc(this.props.data.startTime).format('HH:mm')}</span>
                    </div>
                </div>

                <div className="admin-list-block">
                    <a className="edit" onClick={this.props.handleEditClick}><i className="fa fa-pencil"
                                                                                aria-hidden="true"></i>Ver
                        e alterar dados</a>
                </div>
            </li>
        );
    }
});

var ExistingAppointmentContainer = React.createClass({

    getInitialState: function () {
        return ({})
    },

    handleEditClick: function () {
        console.log('handleEditClick, this.props.data.id ', this.props.data.id);
        if (this.props.editAppointmentFlag === this.props.data.id) {
            this.props.dispatch(setEditAppointmentFlag(-1));
            this.props.dispatch(setEditAppointment(EMPTY_EDIT_APPOINTMENT));
        }
        else {
            this.props.dispatch(setEditAppointmentFlag(this.props.data.id));
        }
    },

    render: function () {
        return (
            this.props.editAppointmentFlag === this.props.data.id ? <li className="admin-list-line"><AppointmentEditSharedComponent
                handleAddClick={this.handleEditClick}
                {...this.props}
                currentAppointmentId={this.props.data.id}
                data={this.props.editAppointment}
                /></li> : <ExistingAppointment handleEditClick={this.handleEditClick} {...this.props}/>
        )
    }
});

module.exports = ExistingAppointmentContainer;
