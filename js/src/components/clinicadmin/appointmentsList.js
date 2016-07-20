var React = require('react');
var ReactDOM = require('react-dom');
import {setShowAddAppointmentFlag} from './actions.js'
import ExistingAppointmentContainer from './existingAppointment.js'

import {mapStateToProps} from './mapstatetoprops.js';

var AppointmentsList = React.createClass({

    render: function () {
        var editAppointment = this.props.editAppointment;
        var dispatch = this.props.dispatch;
        var editAppointmentFlag = this.props.editAppointmentFlag;
        var optionsDoctors = this.props.optionsDoctors;
        var optionsIns = this.props.optionsIns;
        var appointmentsNodes = this.props.appointments.map(function (appointment) {
            return (
                <ExistingAppointmentContainer key={appointment.id}
                                              data={appointment}
                                              optionsDoctors={optionsDoctors}
                                              optionsIns={optionsIns}
                                              dispatch={dispatch}
                                              editAppointmentFlag={editAppointmentFlag}
                                              editAppointment={editAppointment}>
                </ExistingAppointmentContainer>
            );
        });
        return (
            <div>{appointmentsNodes}</div>
        );
    }
});


module.exports = AppointmentsList;
