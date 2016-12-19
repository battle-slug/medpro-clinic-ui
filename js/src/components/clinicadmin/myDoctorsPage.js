var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import Tabs from './tabs.js';
import SearchDoctorLine from './searchDoctorLine.js';
import MyDoctor from './myDoctorContainer.js';
import MyDoctorsList from './myDoctorsList.js';
import MyDoctorAddContainer from './myDoctorAddNew.js';
import PageList from './PageList.js';
import {mapStateToProps} from './mapstatetoprops.js';
import Footer from './Footer.js';

var MyDoctorsContainer = React.createClass({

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
                        <MyDoctorAddContainer {...this.props}/>
                        <MyDoctorsList {...this.props}/>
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

MyDoctorsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var MyDoctors = connect(mapStateToProps)(MyDoctorsContainer);

module.exports = MyDoctors;
