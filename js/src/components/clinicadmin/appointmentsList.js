var React = require('react');
var ReactDOM = require('react-dom');
import {setShowAddAppointmentFlag} from './actions.js'
import ExistingAppointment from './existingAppointment.js'

import {mapStateToProps} from './mapstatetoprops.js';

var AppointmentsList = React.createClass({

    render: function () {
        var appointmentsNodes = this.props.myAppointments.map(function (appointment) {
            return (
                <ExistingAppointment key={appointment.appointment_id} data={appointment}
                                     dispatch={true} appointmentEditFlag={true} newDoctor={true}
                                     doctorEdit={true}
                                     wrongFieldsInEditAppointment={true}>
                </ExistingAppointment>
            );
        });
        return (
            <div>{appointmentsNodes}</div>
        );
    }
});


module.exports = AppointmentsList;
