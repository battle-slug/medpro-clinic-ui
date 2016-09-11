var React = require('react');
import MyDoctorContainer from './myDoctorContainer.js'

var MyDoctorsList = React.createClass({


    render: function () {
        if (this.props.myDoctors != undefined) {
            var optionsSpec = this.props.optionsSpec;
            var dispatch = this.props.dispatch;
            var doctorEditFlag = this.props.doctorEditFlag;
            var doctorEdit = this.props.doctorEdit;
            var newDoctor = this.props.newDoctor;
            var wrongFieldsInEditDoctor = this.props.wrongFieldsInEditDoctor;
            var wrongFieldsInNewDoctor = this.props.wrongFieldsInNewDoctor;
            var optionsDoctors = this.props.optionsDoctors;
            var myDoctors = this.props.myDoctors;
            var doctorNodes = this.props.myDoctors.resultSet.map(function (doctor) {
                return (
                    <MyDoctorContainer key={doctor.doctor_id} data={doctor} optionsSpec={optionsSpec}
                                       dispatch={dispatch} doctorEditFlag={doctorEditFlag} newDoctor={newDoctor}
                                       doctorEdit={doctorEdit}
                                       wrongFieldsInEditDoctor={wrongFieldsInEditDoctor}
                                       wrongFieldsInNewDoctor={wrongFieldsInNewDoctor}
                                       optionsDoctors={optionsDoctors} myDoctors={myDoctors}
                        >
                    </MyDoctorContainer>
                );
            });
        }

        return (
            <div>{doctorNodes}</div>
        );
    }
});


module.exports = MyDoctorsList;