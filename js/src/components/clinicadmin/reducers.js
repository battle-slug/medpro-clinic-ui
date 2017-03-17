export function setTabReducer(state = initialState, action = {}) {
    switch (action.type) {

        case 'TAB':
            return {
                ...state,
                tab: action.data
            };
        case 'ADD_SPECIALITIES':
            return {
                ...state,
                specialitiesOptions: action.data
            };
        case 'SPEC_NAME':
            return {
                ...state,
                specName: action.data
            };

        case 'SPEC_ID':
            return {
                ...state,
                specialityId: action.data
            };

        case 'ADD_DOCS':
            // console.log('options doctors in reducer: ',action.data);
            return {
                ...state,
                optionsDoctors: action.data
            };

        case 'ADD_MY_DOCS':
            return {
                ...state,
                myDoctors: action.data
            };

        case 'SERVICES':
            return {
                ...state,
                services: action.data
            };

        case 'SELECTED_SPECS':
            return {
                ...state,
                selectedSpecs: action.data
            };

        case 'DESCRIPTION':
            return {
                ...state,
                description: action.data
            };

        case 'STARTED_WORKING':
            return {
                ...state,
                startedWorkingWrong: action.data
            };

        case 'PRICE':
            return {
                ...state,
                price: action.data
            };

        case 'ADD_DOCTOR':
            return {
                ...state,
                addDoctor: action.data
            };
        case 'NEW_DOCTOR':

            return {
                ...state,
                newDoctor: action.data
            };

        case 'DOCTOR_EDIT':
            return {
                ...state,
                doctorEdit: action.data
            };

        case 'EDIT_DOCTOR_FLAG':
            return {
                ...state,
                doctorEditFlag: action.data
            };

        case 'DOCTORS_STATE':
            return {
                ...state,
                doctorsState: action.data
            };

        case 'WRONG_FIELDS_IN_NEW_DOCTOR':
            return {
                ...state,
                wrongFieldsInNewDoctor: action.data
            };

        case 'WRONG_FIELDS_IN_EDIT_DOCTOR':
            return {
                ...state,
                wrongFieldsInEditDoctor: action.data
            };

        case 'MY_CLINIC_INFO':
            return {
                ...state,
                clinicInfo: action.data
            };

        case 'MY_USER_INFO':
            return {
                ...state,
                userInfo: action.data
            };

        case 'MY_INFO_EDIT_FLAG':
            return {
                ...state,
                myInfoEditFlag: action.data
            };


        case 'WRONG_FIELDS_IN_MY_INFO':
            return {
                ...state,
                wrongFieldsInMyClinicInfo: action.data
            };
        case 'WRONG_FIELDS_IN_MY_USER_INFO':
            return {
                ...state,
                wrongFieldsInMyUserInfo: action.data
            };

        case 'OPTIONS_INSURANCE':
            return {
                ...state,
                insuranceCompaniesOptions: action.data
            };

        case 'OPTIONS_REGIONS':
            return {
                ...state,
                optionsRegions: action.data
            };

        case 'SHOW_ADD_APPOINTMENT_FLAG':
            return {
                ...state,
                showAddAppointmentFlag: action.data
            };
        case 'APPOINTMENTS':
            return {
                ...state,
                appointments: action.data
            };

        case 'APPOINTMENTS_FILTER':
            return {
                ...state,
                appointmentsFilter: action.data
            };

        case 'NEW_APPOINTMENT':
            return {
                ...state,
                newAppointment: action.data
            };

        case 'EDIT_APPOINTMENT':
            return {
                ...state,
                editAppointment: action.data
            };

        case 'EDIT_APPOINTMENT_TEMP_FIELDS':
            return {
                ...state,
                editAppointmentTempFields: action.data
            };

        case 'EDIT_APPOINTMENT_FLAG':
            return {
                ...state,
                editAppointmentFlag: action.data
            };

        case 'WRONG_FIELDS_IN_NEW_APPOINTMENT':
            return {
                ...state,
                wrongFieldsInNewAppointment: action.data
            };

        case 'WRONG_FIELDS_IN_EDIT_APPOINTMENT':
            return {
                ...state,
                wrongFieldsInEditAppointment: action.data
            };

        case 'REVIEWS':
            return {
                ...state,
                reviews: action.data
            };

        case 'REVIEWS_FILTER':
            return {
                ...state,
                reviewsFilter: action.data
            };
        case 'DISCOUNTS':
            // console.log('reducer discounts', action.data);
            return {
                ...state,
                discounts: action.data
            };

        case 'DISCOUNTS_FILTER':
            // console.log('reducer discounts filters', action.data);
            return {
                ...state,
                discountsFilter: action.data
            };

        case 'NEW_DISCOUNT':
            // console.log('reducer newDiscount', action.data);
            return {
                ...state,
                newDiscount: action.data
            };

        case 'EDIT_DISCOUNT':
            // console.log('reducer editDiscount', action.data);
            return {
                ...state,
                editDiscount: action.data
            };

        case 'WRONG_FIELDS_IN_NEW_DISCOUNT':
            return {
                ...state,
                wrongFieldsInNewDiscount: action.data
            };

        case 'WRONG_FIELDS_IN_EDIT_DISCOUNT':
            return {
                ...state,
                wrongFieldsInEditDiscount: action.data
            };

        default:
            return state;
    }
}
