var React = require('react');
var ReactDOM = require('react-dom');
import {setShowAddAppointmentFlag} from './actions.js'
import AppointmentEditSharedComponent from './appointmentEditSharedComponent.js'
import {EMPTY_SCHEDULE} from './constants.js'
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


import {mapStateToProps} from './mapstatetoprops.js';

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
            this.props.showAddAppointmentFlag ? <AppointmentEditSharedComponent handleAddClick={this.handleAddClick}
                                                                                data={this.props.newAppointment} {...this.props} schedule={EMPTY_SCHEDULE}/> :
                <ShowOrHideAppointment handleAddClick={this.handleAddClick} {...this.props}/>
        );
    }
});


module.exports = AddNewAppointment;
