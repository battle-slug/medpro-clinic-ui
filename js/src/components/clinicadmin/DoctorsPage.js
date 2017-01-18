var React = require('react');
var connect = require('react-redux').connect;
import Tabs from './Tabs.js';
import SearchDoctorLine from './SearchDoctorLine.js';
import Doctor from './DoctorEditExisting.js';
import DoctorsList from './DoctorsList.js';
import DoctorAddContainer from './DoctorAddNew.js';
import PageList from './PageList.js';
import {mapStateToProps} from './Mapstatetoprops.js';
import Footer from './Footer.js';

var DoctorsContainer = React.createClass({

    render: function () {
        return (

            <div className="container container--admin">
                <Tabs history={this.context.history} {...this.props}/>

                <section className="main">
                    <section className="main__header">
                        <a href="#" className="logo"></a>
                        <SearchDoctorLine {...this.props}/>
                    </section>

                    <section className="main__content">
                        <DoctorAddContainer {...this.props}/>
                        <DoctorsList {...this.props}/>
                        <PageList maxPage={this.props.myDoctors.maxPage}
                                  currentPage={this.props.myDoctors.currentPage}
                                  queryParams={this.props.myDoctors.queryParams}
                                  pathname={'/clinic_administration/doctors'}/>
                    </section>
                </section>
                <Footer/>
            </div>
        );
    }
});

DoctorsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Doctors = connect(mapStateToProps)(DoctorsContainer);

module.exports = Doctors;
