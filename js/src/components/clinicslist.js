var React = require('react');
var Link = require('react-router').Link;
import Clinic from './clinic.js'

var ClinicsList = React.createClass({
    render: function () {
        var clinicNodes = this.props.data.map(function (clinic) {
            return (
                <Clinic key={clinic.clinic_id} data={clinic}>
                </Clinic>
            );
        });

        return (
            <div> {clinicNodes} </div>
        );
    }
});


module.exports = ClinicsList;

