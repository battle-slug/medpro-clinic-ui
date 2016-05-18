var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
import {mapStateToProps} from './mapstatetoprops.js';


var RegistrationSuccessful = React.createClass({

    componentDidMount: function() {
        setTimeout(function() { window.location='/login'; }, 5000);
    },

    render: function () {
        return (
            <div id="div_success" className="brd">
                <div className="header">
                    <div className="comment"></div>
                    <div className="title">Registration successful</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div>
                    <div className="messages">
                        <label>Please check your email for account activation. You will be redirected to login page shortly.</label>
                    </div>
                    <div className="messages">
                        <label></label>
                    </div>
                </div>
            </div>
        );
    }
});

RegistrationSuccessful.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = RegistrationSuccessful;