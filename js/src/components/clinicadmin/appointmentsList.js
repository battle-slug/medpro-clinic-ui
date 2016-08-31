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
        var appointments = this.props.appointments;
        var editAppointmentTempFields = this.props.editAppointmentTempFields;
        var appointmentsNodes = this.props.appointments.resultSet.map(function (appointment) {
            return (
                <ExistingAppointmentContainer key={appointment.id}
                                              data={appointment}
                                              optionsDoctors={optionsDoctors}
                                              optionsIns={optionsIns}
                                              dispatch={dispatch}
                                              editAppointmentFlag={editAppointmentFlag}
                                              editAppointment={editAppointment}
                                              editAppointmentTempFields={editAppointmentTempFields}
                                              appointments={appointments}>
                </ExistingAppointmentContainer>
            );
        });
        return (
            <ul className="admin-list admin-list--appointments">

                <li className="admin-list-line admin-list-line--labels">

                    <div className="admin-list-block">
                        <div className="admin-list__title">Nome do médico</div>
                    </div>

                    <div className="admin-list-block">
                        <div className="admin-list__title">Nome do cliente</div>
                    </div>

                    <div className="admin-list-block">
                        <div className="admin-list__title">Dia e hora do cinsulta</div>
                    </div>

                    <div className="admin-list-block">
                        <div className="admin-list__title"></div>
                    </div>
                </li>
                {appointmentsNodes}
            </ul>
        );
    }
});

module.exports = AppointmentsList;
