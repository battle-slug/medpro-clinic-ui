var React = require('react');
import MyDoctorContainer from './myDoctorContainer.js'

var MyDoctorsList = React.createClass({
    render: function () {
        if (this.props.myDoctors != undefined) {
            var doctorNodes = this.props.myDoctors.resultSet.map(doctor =>
                    <MyDoctorContainer key={doctor.doctor_id} data={doctor}
                                       optionsSpec={this.props.optionsSpec}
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

module.exports = MyDoctorsList;
