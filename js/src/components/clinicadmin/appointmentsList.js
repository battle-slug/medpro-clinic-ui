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
            <div>
                <section className="consult consult-labels">
                    <div className="consult-block">
                        <div className="consult__title">Nome do médico</div>
                    </div>
                    <div className="consult-block consult-block--client">
                        <div className="consult__title">Nome do Cliente</div>
                    </div>
                    <div className="consult-block">
                        <div className="consult__title">Dia e hora do cinsulta</div>
                    </div>
                    <div className="consult-block consult-block--edit">
                        <div className="consult__title"></div>
                    </div>
                </section>
                {appointmentsNodes}
            </div>
        );
    }
});


module.exports = AppointmentsList;
