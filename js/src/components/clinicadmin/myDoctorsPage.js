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
import MyDoctorAddContainer from './myDoctorAddNew.js'

import {mapStateToProps} from './mapstatetoprops.js';

var MyDoctorsContainer = React.createClass({

    render: function () {
        return (

            <div className="div_medicos">
                <div className="shadow-layer invisible" id="spinner"><i className="fa fa-spinner fa-pulse fa-3x fa-fw"></i></div>
                <Tabs history={this.context.history} {...this.props}/>
                <div className="content brd">
                    <div className="header">
                        <div className="row1">
                            <div></div>
                            <a href="#" className="logo2"></a>
                        </div>
                        <SearchDoctorLine {...this.props}/>
                    </div>

                    <div className="main">
                        <MyDoctorAddContainer {...this.props}/>
                        <MyDoctorsList {...this.props}/>
                    </div>
                </div>
            </div>
        );
    }
});

MyDoctorsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var MyDoctors = connect(mapStateToProps)(MyDoctorsContainer);

module.exports = MyDoctors;
