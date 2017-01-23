var React = require('react');
import {setShowAddAppointmentFlag} from './Actions.js'
import AppointmentAddAndEditShared from './AppointmentAddAndEditShared.js'

var ShowOrHideAppointment = React.createClass({

    render: function () {
        return (
            <a className="add-edit" onClick={this.props.handleAddClick}>
                <i className="fa fa-plus" aria-hidden="true"></i>
                <span>Adicionar novo marcação</span>
            </a>
        );
    }
});

import {mapStateToProps} from './Mapstatetoprops.js';

var AddNewAppointment = React.createClass({

    handleAddClick: function () {
        if (this.props.showAddAppointmentFlag) {
            this.props.dispatch(setShowAddAppointmentFlag(false))
        }
        else {
            this.props.dispatch(setShowAddAppointmentFlag(true))
        }

    },

    render: function () {
        return (
            this.props.showAddAppointmentFlag ?
                <AppointmentAddAndEditShared
                    isEditModule={false}
                    handleAddClick={this.handleAddClick}
                    data={this.props.newAppointment}
                    wrongFields={this.props.wrongFieldsInNewAppointment}
                    {...this.props}/> :
                <ShowOrHideAppointment handleAddClick={this.handleAddClick} {...this.props}/>
        );
    }
});

module.exports = AddNewAppointment;
