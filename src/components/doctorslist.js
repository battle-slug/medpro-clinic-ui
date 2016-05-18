var React = require('react');
import Doctor from './doctor.js'

var DoctorsList = React.createClass({
    render: function () {
        var doctorNodes = this.props.data.map(function (doctor) {
            return (
                <Doctor key={doctor.doctor_id} data={doctor}>
                </Doctor>
            );
        });

        return (
            <div>{doctorNodes}</div>
        );
    }
});


module.exports = DoctorsList;