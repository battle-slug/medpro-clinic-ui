export function mapStateToProps(state) {
    return {
        tab: state.tab,
        optionsSpec: state.optionsSpec,
        specialityId: state.specialityId,
        specName: state.specName,
        optionsDoctors: state.optionsDoctors,
        myDoctors: state.myDoctors,
        doctorName: state.doctorName,
        services: state.services,
        selectedSpecs: state.selectedSpecs,
        description: state.description,
        startedWorking: state.startedWorking,
        price: state.price,
        addDoctor: state.addDoctor,
        doctorEdit: state.doctorEdit,
        newDoctor: state.newDoctor,
        doctorEditFlag: state.doctorEditFlag,
        doctorsState: state.doctorsState,
        wrongFieldsInEditDoctor: state.wrongFieldsInEditDoctor,
        wrongFieldsInNewDoctor: state.wrongFieldsInNewDoctor,
        clinicInfo: state.clinicInfo,
        userInfo: state.userInfo,
        myInfoEditFlag: state.myInfoEditFlag,
        wrongFieldsInMyClinicInfo: state.wrongFieldsInMyClinicInfo,
        optionsIns: state.optionsIns
    };
};