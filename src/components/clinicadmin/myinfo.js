var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import Tabs from './tabs.js';
import SearchDoctorLine from './searchDoctorLine.js';
import MyDoctor from './mydoctorcontainer.js';
import MyDoctorsList from './mydoctorslist.js';
import MyDoctorAddContainer from './myDoctorAdd.js'

import {mapStateToProps} from './mapstatetoprops.js';

var MyInfoContainer = React.createClass({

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

MyInfoContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var MyInfo = connect(mapStateToProps)(MyInfoContainer);

module.exports = MyInfo;
