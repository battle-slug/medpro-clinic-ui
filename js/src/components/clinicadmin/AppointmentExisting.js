var React = require('react');
var moment = require('moment');
import {setShowAddAppointmentFlag, setEditAppointmentFlag, setEditAppointment} from './Actions.js'
import AppointmentAddAndEditShared from './AppointmentAddAndEditShared.js'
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
            <li className={this.props.data.state =='deleted'?"admin-list__line"
            + " disabled disabled--cancelled":this.props.data.past?"admin-list__line disabled disabled--expired":"admin-list__line"}>
                <div className="admin-list__block">
                    <div className="admin-list__item">{this.props.data.doctorName}</div>
                    <div className="admin-list__additional"></div>
                </div>

                <div className="admin-list__block">
                    <div className="admin-list__item">{this.props.data.patientName}</div>
                    <div className="admin-list__additional">{this.props.data.patientEmail}</div>
                    <div className="admin-list__additional">t: {this.props.data.patientPhone}</div>
                </div>

                <div className="admin-list__block">
                    <div className="admin-list__item">
                        <span>{moment.utc(this.props.data.startTime).format('DD/MM/YYYY')}</span>
                        <span>{moment.utc(this.props.data.startTime).format('HH:mm')}</span>
                    </div>
                </div>

                <div className="admin-list__block">
                    <button type="button" className="edit" onClick={this.props.handleEditClick}>
                        <i className="fa fa-pencil" aria-hidden="true"></i>
                        Ver e alterar dados
                    </button>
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
        // console.log('handleEditClick, this.props.data.id ', this.props.data.id);
        if (this.props.editAppointmentFlag === this.props.data.id) {
            this.props.dispatch(setEditAppointmentFlag(-1));
            //this.props.dispatch(setEditAppointment(EMPTY_EDIT_APPOINTMENT));
            //this.props.dispatch(setEditAppointmentTempFields(EMPTY_EDIT_APPOINTMENT));
        }
        else {
            this.props.dispatch(setEditAppointmentFlag(this.props.data.id));
        }
    },

    render: function () {
        return (
            this.props.editAppointmentFlag === this.props.data.id ?
                <li className="admin-list__line"><AppointmentAddAndEditShared
                    isEditModule={true}
                    handleAddClick={this.handleEditClick}
                    {...this.props}
                    currentAppointmentId={this.props.data.id}
                    data={this.props.editAppointment}
                    wrongFields={this.props.wrongFieldsInEditAppointment}
                    /></li> :
                <ExistingAppointment handleEditClick={this.handleEditClick} {...this.props}/>
        )
    }
});

module.exports = ExistingAppointmentContainer;
