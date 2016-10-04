var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;

import Tabs from './tabs.js';
import SearchDoctorLine from './searchDoctorLine.js';

import {mapStateToProps} from './mapstatetoprops.js';

var ReviewsPageContainer = React.createClass({
    render: function () {
        return (
        <div className="container">
            <Tabs history={this.context.history} {...this.props}/>

            <section className="main">
                <section className="main-header">
                    <a href="#" className="logo-admin"></a>
                    <SearchDoctorLine {...this.props}/>
                </section>

            </section>
        </div>)
    }
});

var ReviewsPage = connect(mapStateToProps)(ReviewsPageContainer);

module.exports = ReviewsPage;
