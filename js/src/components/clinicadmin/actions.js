export function tabCreator(tab) {
    return {
        type: 'TAB',
        data: tab
    }
};

export function setSpecCreator(optionsSpec) {
    return {
        type: 'ADD_SPECIALITIES',
        data: optionsSpec
    }
};

export function specNameCreator(specName) {
    return {
        type: 'SPEC_NAME',
        data: specName
    }
};

export function currentSpecIdCreator(specialityId) {
    return {
        type: 'SPEC_ID',
        data: specialityId
    }
};

export function setDocOptionsCreator(optionsDoctors) {
    return {
        type: 'ADD_DOCS',
        data: optionsDoctors
    }
};

export function setMyDocsCreator(doctors) {
    return {
        type: 'ADD_MY_DOCS',
        data: doctors
    }
};

export function setServices(services) {
    return {
        type: 'SERVICES',
        data: services
    }
};

export function setSelectedSpecs(selectedSpecs) {
    return {
        type: 'SELECTED_SPECS',
        data: selectedSpecs
    }
};

export function setDescription(description) {
    return {
        type: 'DESCRIPTION',
        data: description
    }
};

export function setStartedWorking(startedWorkingWrong) {
    return {
        type: 'STARTED_WORKING',
        data: startedWorkingWrong
    }
};

export function setPrice(price) {
    return {
        type: 'PRICE',
        data: price
    }
};

export function setAddDoctor(addDoctor) {
    return {
        type: 'ADD_DOCTOR',
        data: addDoctor
    }
};

export function setEditDoctorFlag(doctorEditFlag) {
    return {
        type: 'EDIT_DOCTOR_FLAG',
        data: doctorEditFlag
    }
};

export function setNewDoctor(newDoctor) {
    return {
        type: 'NEW_DOCTOR',
        data: newDoctor
    }
};

export function setDoctorEdit(doctorEdit) {
    return {
        type: 'DOCTOR_EDIT',
        data: doctorEdit
    }
};

export function setStoreDoctorsState(doctorsState) {
    return {
        type: 'DOCTORS_STATE',
        data: doctorsState
    }
};

export function setWrongFieldsInNewDoctor(fields) {
    return {
        type: 'WRONG_FIELDS_IN_NEW_DOCTOR',
        data: fields
    }
};

export function setWrongFieldsInEditDoctor(fields) {
    return {
        type: 'WRONG_FIELDS_IN_EDIT_DOCTOR',
        data: fields
    }
};

export function setMyClinicInfo(clinicInfo) {
    return {
        type: 'MY_CLINIC_INFO',
        data: clinicInfo
    }
};

export function setMyUserInfo(userInfo) {
    return {
        type: 'MY_USER_INFO',
        data: userInfo
    }
};

export function setMyInfoEditFlag(myInfoEditFlag) {
    return {
        type: 'MY_INFO_EDIT_FLAG',
        data: myInfoEditFlag
    }
};

export function setWrongFieldsInMyClinicInfo(fields) {
    return {
        type: 'WRONG_FIELDS_IN_MY_INFO',
        data: fields
    }
};

export function setWrongFieldsInMyUserInfo(fields) {
    return {
        type: 'WRONG_FIELDS_IN_MY_USER_INFO',
        data: fields
    }
};

export function setOptionsIns(optionsIns) {
    return {
        type: 'OPTIONS_INSURANCE',
        data: optionsIns
    }
};

export function setOptionsRegions(optionsRegions) {
    return {
        type: 'OPTIONS_REGIONS',
        data: optionsRegions
    }
};

export function setShowAddAppointmentFlag(showAddAppointmentFlag) {
    return {
        type: 'SHOW_ADD_APPOINTMENT_FLAG',
        data: showAddAppointmentFlag
    }
};

export function setAppointments(appointments) {
    return {
        type: 'APPOINTMENTS',
        data: appointments
    }
};

export function setAppointmentsFilter(appointmentsFilter) {
    return {
        type: 'APPOINTMENTS_FILTER',
        data: appointmentsFilter
    }
};

export function setNewAppointment(newAppointment) {
    return {
        type: 'NEW_APPOINTMENT',
        data: newAppointment
    }
};

export function setEditAppointment(editAppointment) {
    return {
        type: 'EDIT_APPOINTMENT',
        data: editAppointment
    }
};


export function setEditAppointmentTempFields(editAppointmentTempFields) {
    return {
        type: 'EDIT_APPOINTMENT_TEMP_FIELDS',
        data: editAppointmentTempFields
    }
};


export function setEditAppointmentFlag(editAppointmentFlag) {
    return {
        type: 'EDIT_APPOINTMENT_FLAG',
        data: editAppointmentFlag
    }
};

export function setWrongFieldsInNewAppointment(fields) {
    return {
        type: 'WRONG_FIELDS_IN_NEW_APPOINTMENT',
        data: fields
    }
};

export function setWrongFieldsInEditAppointment(fields) {
    return {
        type: 'WRONG_FIELDS_IN_EDIT_APPOINTMENT',
        data: fields
    }
};


export function setReviews(reviews) {
    return {
        type: 'REVIEWS',
        data: reviews
    }
};

export function setReviewsFilter(reviewsFilter) {
    return {
        type: 'REVIEWS_FILTER', data: reviewsFilter
    }
}
export function setDiscounts(discounts) {
  // console.log('we set discounts', discounts);
    return {
        type: 'DISCOUNTS',
        data: discounts
    }
};

export function setDiscountsFilter(discountsFilter) {
  // console.log('we set discounts filters', discountsFilter);
    return {
        type: 'DISCOUNTS_FILTER',
        data: discountsFilter
    }
};

export function setNewDiscount(newDiscount) {
  // console.log('we set newDiscount', newDiscount);
    return {
        type: 'NEW_DISCOUNT',
        data: newDiscount
    }
};

export function setEditDiscount(editDiscount) {
    // console.log('we set editDiscount', editDiscount);
    return {
        type: 'EDIT_DISCOUNT',
        data: editDiscount
    }
};

export function setWrongFieldsInNewDiscount(fields) {
    return {
        type: 'WRONG_FIELDS_IN_NEW_DISCOUNT',
        data: fields
    }
};

export function setWrongFieldsInEditDiscount(fields) {
    return {
        type: 'WRONG_FIELDS_IN_EDIT_DISCOUNT',
        data: fields

    }
};
