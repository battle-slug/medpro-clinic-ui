var React = require('react');
var ReactDOM = require('react-dom');

var AppointmentEditSharedComponent = React.createClass({

    render: function () {
        return (
            <a className="add-edit" onClick={this.props.handleAddClick}>
                <i className="fa fa-plus" aria-hidden="true"></i>
                <span>Hide novo marcação</span>
            </a>
        );
    }
});

module.exports = AppointmentEditSharedComponent;