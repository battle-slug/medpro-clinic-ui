var React = require('react');
import MyDoctorContainer from './mydoctorcontainer.js'

var MyDoctorsList = React.createClass({


    render: function () {
        if (this.props.myDoctors != undefined) {
            var optionsSpec = this.props.optionsSpec;
            var dispatch = this.props.dispatch;
            var doctorEditFlag = this.props.doctorEditFlag;
            var doctorEdit = this.props.doctorEdit;
            var newDoctor = this.props.newDoctor;
            var doctorNodes = this.props.myDoctors.map(function (doctor) {
                return (
                    <MyDoctorContainer key={doctor.doctor_id} data={doctor} optionsSpec={optionsSpec}
                                       dispatch={dispatch} doctorEditFlag={doctorEditFlag} newDoctor={newDoctor} doctorEdit={doctorEdit}>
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