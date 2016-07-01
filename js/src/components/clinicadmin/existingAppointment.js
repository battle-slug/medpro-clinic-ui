var React = require('react');
var ReactDOM = require('react-dom');
import {setShowAddAppointmentFlag} from './actions.js'
import AppointmentEditSharedComponent from './appointmentEditSharedComponent.js'


import {mapStateToProps} from './mapstatetoprops.js';

var ExistingAppointment = React.createClass({

    render: function () {
        return (
            <section className="consult">
                <div className="consult-block__number">

                </div>
                <div className="consult-block">
                    <div className="consult__item">Nome do médico</div>
                    <div className="consult__additional">Especialidade</div>
                </div>
                <div className="consult-block">
                    <div className="consult__item">Nome do Cliente</div>
                    <div className="consult__additional">Seguro\Sub-sistema</div>

                </div>
                <div className="consult-block">
                    <div className="consult__item">23/08/16</div>
                    <div className="consult__additional"></div>
                </div>
                <div className="consult-block">
                    <div className="consult__item">14:00</div>
                    <div className="consult__additional"></div>
                </div>
                <a className="edit"><i className="fa fa-pencil" aria-hidden="true"></i>Alterar consulta</a>
                <a className="edit edit--cancel"><i className="fa fa-trash" aria-hidden="true"></i>De-marcar consulta</a>
            </section>
        );
    }
});


module.exports = ExistingAppointment;
