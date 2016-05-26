var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var SchedulingSuccessful = React.createClass({

    componentDidMount: function() {
        var self = this;
        setTimeout(function() { self.context.history.pushState(null, '/search/doctors?page=1&orderBy=rating'); }, 5000);
    },

    render: function () {
        return (
            <div id="div_success" className="brd">
                <div className="header">
                    <div className="comment"></div>
                    <div className="title">Scheduling successful</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div>
                    <div className="messages">
                        <label>Please check your email for appointment confirmation. You will be redirected to main page shortly.</label>
                    </div>
                    <div className="messages">
                        <label></label>
                    </div>
                </div>
            </div>
        );
    }
});

SchedulingSuccessful.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = SchedulingSuccessful;