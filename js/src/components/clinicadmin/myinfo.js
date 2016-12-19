var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import Tabs from './tabs.js';
import MyInfoComponent from './myInfoComponent.js';
import Footer from './Footer.js';

import {mapStateToProps} from './mapstatetoprops.js';

var MyInfoContainer = React.createClass({

    render: function () {
        return (
            <div className="container container--admin">
                <Tabs history={this.context.history} {...this.props}/>

                <section className="main">
                    <section className="main__header">
                        <a href="#" className="logo"></a>

                    </section>

                    <section className="main__content">
                        <MyInfoComponent {...this.props}/>
                    </section>
                </section>
                <Footer/>
            </div>
        );
    }
});


var MyInfo = connect(mapStateToProps)(MyInfoContainer);

module.exports = MyInfo;
