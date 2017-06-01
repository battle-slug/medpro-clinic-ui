export const URL_INFO = '/clinic_administration/info';
export const URL_ROOT = '/clinic_administration/';
export const URL_DOCTORS = '/clinic_administration/doctors';
export const URL_APPOINTMENTS = '/clinic_administration/appointments';

export const URL_REVIEWS='/clinic_administration/reviews';

export const URL_DISCOUNTS='/clinic_administration/discounts';

export const EMPTY_SCHEDULE = [{"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
    "day_id": null, "dayNumber": 0, "intervals": [], "spans": []
}, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}];

export const EMPTY_EDIT_APPOINTMENT = {
    "id": null, "comments": null, "confirmed": null, "cancelTime": null, "cancelledByPatient": null,
    "occuredByClinic": null, "doctorProfileId": null, "patient": {
        "id": null, "name": null, "address": null, "email": null, "insuranceNumber": null,
        "birthDate": null, "phone": null
    }, "startTime": null, "endTime": null, "insuranceCompanyId": null
};

export const EMPTY_DOCTOR = {
    "firstName": "", "lastName": "", "doctorprofile_id": null, "startedWorking": "", "image": null,
    "rating": null, "services": "", "courses": "", "nif": "", "reviewsNumber": null,
    "description": "", "education": "", "kids": false, "home": false, "price": "",
    "specialitiesInString": "", "reviews": [], "clinic": null, "created": null, "doctorBase": null,
    "specialities": [], "state": null, "region": null, "schedule": {
        "schedule_id": null, "clinic": null, "doctor": null, "created": null, "startingFrom": null,
        "validity": null, "days": []
    }, "clinic_id": null, "doctor_id": -1, "firstName": "", "lastName": "", "stateName": null,
    "name": "", "region_id": null, "allIntervals": []

};

export const TEXTAREA_MAX_VALUE = 2000;
