var React = require('react');
var connect = require('react-redux').connect;
import Tabs from './Tabs.js';
import SearchAppointmentsLine from './SearchAppointmentsLine.js';
import AddNewAppointment from './AddNewAppointment.js';
import AppointmentsList from './AppointmentsList.js';
import PageList from './PageList.js';
import Footer from './Footer.js';

import {mapStateToProps} from './mapstatetoprops.js';

var AppointmentsContainer = React.createClass({

    render: function () {
      // console.log('this.props', this.props);
      return (
        <div className="container container--admin">
          <Tabs history={this.context.history} {...this.props}/>
          <section className="main">
            <section className="main__header">
              <a href="/" className="logo"></a>
              <SearchAppointmentsLine {...this.props}/>
            </section>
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

var Appointments = connect(mapStateToProps)(AppointmentsContainer);

module.exports = Appointments;
