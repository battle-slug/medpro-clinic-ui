var React = require('react');
import {setShowAddAppointmentFlag} from './Actions.js'
import ExistingAppointmentContainer from './AppointmentExisting.js'

import {mapStateToProps} from './mapstatetoprops.js';

var AppointmentsList = React.createClass({

    render: function () {
        var appointmentsNodes = this.props.appointments.resultSet.map(appointment =>
            <ExistingAppointmentContainer key={appointment.id}
                                          data={appointment}
                                          optionsDoctors={this.props.optionsDoctors}
                                          insuranceCompaniesOptions={this.props.insuranceCompaniesOptions}
                                          dispatch={this.props.dispatch}
                                          editAppointmentFlag={this.props.editAppointmentFlag}
                                          editAppointment={this.props.editAppointment}
                                          editAppointmentTempFields={this.props.editAppointmentTempFields}
                                          wrongFieldsInEditAppointment={this.props.wrongFieldsInEditAppointment}
                                          appointments={this.props.appointments}/>);
        return (
            <ul className="admin-list admin-list--appointments">

                <li className="admin-list__line admin-list__line--labels">

                    <div className="admin-list__block">
                        <div className="admin-list__title">Nome do médico</div>
                    </div>

                    <div className="admin-list__block">
                        <div className="admin-list__title">Nome do cliente</div>
                    </div>

                    <div className="admin-list__block">
                        <div className="admin-list__title">Dia e hora do cinsulta</div>
                    </div>

                    <div className="admin-list__block">
                        <div className="admin-list__title"></div>
                    </div>
                </li>
                {appointmentsNodes}
            </ul>
        );
    }
});

module.exports = AppointmentsList;
