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
                <Tabs history={this.context.history} {...this.props}/>

                <div className="content brd">
                    <div className="header">

                    </div>

                    <div className="main">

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
