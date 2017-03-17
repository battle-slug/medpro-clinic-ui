var React = require('react');
import DoctorContainer from './DoctorEditExisting.js'

var DoctorsList = React.createClass({
    render: function () {
        if (this.props.myDoctors != undefined) {
            var doctorNodes = this.props.myDoctors.resultSet.map(doctor =>
                    <DoctorContainer key={doctor.doctor_id} data={doctor}
                                       specialitiesOptions={this.props.specialitiesOptions}
                                       dispatch={this.props.dispatch}
                                       doctorEditFlag={this.props.doctorEditFlag}
                                       newDoctor={this.props.newDoctor}
                                       doctorEdit={this.props.doctorEdit}
                                       wrongFieldsInEditDoctor={this.props.wrongFieldsInEditDoctor}
                                       wrongFieldsInNewDoctor={this.props.wrongFieldsInNewDoctor}
                                       optionsDoctors={this.props.optionsDoctors}
                                       myDoctors={this.props.myDoctors} />);
        }
        return (
            <ul className="doctor doctor--admin">{doctorNodes}</ul>
        );
    }
});

module.exports = DoctorsList;
