var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import Tabs from './tabs.js';
import HeaderWithSearchAppointmentsLine from './searchAppointmentsLine.js';
import AddNewAppointment from './addNewAppointment.js';
import AppointmentsList from './appointmentsList.js';
import PageList from './PageList.js';
import Footer from './Footer.js';

import {mapStateToProps} from './mapstatetoprops.js';

var MyAppointmentsContainer = React.createClass({

    render: function () {
        return (
            <div className="container container--admin">
                <Tabs history={this.context.history} {...this.props}/>
                <section className="main">
                    <HeaderWithSearchAppointmentsLine {...this.props}/>
                    <section className="main__content">
                        <AddNewAppointment {...this.props}/>
                        <AppointmentsList {...this.props}/>
                        <PageList maxPage={this.props.appointments.maxPage}
                                  currentPage={this.props.appointments.currentPage}
                                  queryParams={this.props.appointments.queryParams}
                                  pathname={'/clinic_administration/appointments'}/>
                    </section>
                </section>
                <Footer/>
            </div>
        );
    }
});

var MyAppointments = connect(mapStateToProps)(MyAppointmentsContainer);

module.exports = MyAppointments;
