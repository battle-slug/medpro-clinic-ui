var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;
var createBrowserHistory = require('history/lib/createBrowserHistory');
//import { createHashHistory } from 'history';
var moment = require('moment');
require('moment/locale/pt');
require("../../sass/full.scss");

import Doctors from './components/clinicadmin/DoctorsPage.js';
import Info from './components/clinicadmin/InfoPage.js';
import Appointments from './components/clinicadmin/AppointmentsPage.js'

import ReviewsPage from './components/clinicadmin/ReviewsPage.js';

import {specDispatcher, docOptionsDispatcher, myDocsDispatcher, insDispatcher, appointmentsDispatcher, discountsDispatcher, reviewsDispatcher} from './components/clinicadmin/dispatchers.js'

import DiscountsPage from './components/clinicadmin/DiscountsPage.js'

import {setTabReducer} from './components/clinicadmin/reducers.js'
import {URL_INFO, URL_DOCTORS, URL_ROOT} from './components/clinicadmin/Constants.js'
import {hideMessage, fetch} from './components/clinicadmin/utils.js'
var createStore = require('redux').createStore;
import {tabCreator, setSpecCreator, setDocOptionsCreator, setMyDocsCreator, setOptionsIns, setAppointments} from './components/clinicadmin/Actions.js'

window.onload = init;

var initialState = {
    tab: window.location.pathname,
    specialitiesOptions: [{"value": 1, "label": "Anatomia Patológica"},
        {"value": 2, "label": "Anestesiologia"}, {
            "value": 3, "label": "Angiologia e Cirurgia Vascular"
        }, {"value": 4, "label": "Cardiologia"}, {"value": 5, "label": "Cardiologia Pediátrica"}, {
            "value": 6, "label": "Cirurgia Cardiotorácica"
        }, {"value": 7, "label": "Cirurgia Geral"}, {"value": 8, "label": "Cirurgia Maxilo-Facial"},
        {
            "value": 9, "label": "Cirurgia Pediátrica"
        }, {"value": 10, "label": "Cirurgia Plástica Reconstrutiva e Estética"}, {
            "value": 11, "label": "Dermato-Venereologia"
        }, {"value": 12, "label": "Doenças Infecciosas"}, {"value": 13, "label": "Endocrinologia"},
        {
            "value": 14, "label": "Nutrição"
        }, {"value": 15, "label": "Estomatologia"}, {"value": 16, "label": "Gastrenterologia"}, {
            "value": 17, "label": "Genética Médica"
        }, {"value": 18, "label": "Ginecologia/Obstetrícia"},
        {"value": 19, "label": "Imunoalergologia"}, {
            "value": 20, "label": "Imunohemoterapia"
        }, {"value": 21, "label": "Hematologia Clínica"},
        {"value": 22, "label": "Medicina Desportiva"}, {
            "value": 23, "label": "Medicina do Trabalho"
        }, {"value": 24, "label": "Medicina Física e de Reabilitação"}, {
            "value": 25, "label": "Medicina Geral e Familiar"
        }, {"value": 26, "label": "Medicina Interna"}, {"value": 27, "label": "Medicina Legal"}, {
            "value": 28, "label": "Medicina Nuclear"
        }, {"value": 29, "label": "Medicina Tropical"}, {"value": 30, "label": "Nefrologia"}, {
            "value": 31, "label": "Neurocirurgia"
        }, {"value": 32, "label": "Neurologia"}, {"value": 33, "label": "Neurorradiologia"}, {
            "value": 34, "label": "Oftalmologia"
        }, {"value": 35, "label": "Oncologia Médica"}, {"value": 36, "label": "Ortopedia"}, {
            "value": 37, "label": "Otorrinolaringologia"
        }, {"value": 38, "label": "Patologia Clínica"}, {"value": 39, "label": "Pediatria"}, {
            "value": 40, "label": "Pneumologia"
        }, {"value": 41, "label": "Psiquiatria"}, {
            "value": 42, "label": "Psiquiatria da Infância e da Adolescência"
        }, {"value": 43, "label": "Radiologia"}, {"value": 44, "label": "Radioncologia"}, {
            "value": 45, "label": "Reumatologia"
        }, {"value": 46, "label": "Urologia"}, {"value": 47, "label": "Medicina Dentária"}],
    regionsOptions: [{"value": 15, "label": "Estomatologia"},
        {"value": 16, "label": "Gastrenterologia"}],
    optionsDoctors: [{"value": 2, "label": "2222 Pereira"}, {"value": 3, "label": "33333 Pereira"},
        {
            "value": 1, "label": "11111 Pereira"
        }], newAppointment: {
        "id": null, "startTime": null, "endTime": null, "comments": null, "confirmed": null,
        "cancelTime": null, "cancelledByPatient": null, "occuredByClinic": null,
        "doctorProfileId": null, "patient": {id: null},

    }, editAppointment: {
        "doctorProfile": {}, "patient": {}
    }, editAppointmentTempFields: {}, newDoctor: {
        vacations: [], "doctorprofile_id": null, "startedWorking": "", "image": null,
        "rating": null, "services": "", "courses": "", "nif": "", "reviewsNumber": null,
        "description": "", "education": "", "kids": false, "home": false, "price": "",
        "specialitiesInString": "", "reviews": [], "clinic": null, "created": null,
        "doctorBase": null, "specialities": [], "state": null, "region": null, "schedule": {
            "schedule_id": null, "doctorProfile": null, "created": null, "startingFrom": null,
            "validity": null, "days": []
        }, "clinic_id": null, "doctor_id": -1, "firstName": "", "lastName": "", "stateName": null,
        "name": "", "region_id": null, "allIntervals": []
    }, wrongFieldsInEditAppointment: {patient: {}},  wrongFieldsInNewAppointment: {patient: {}},
    wrongFieldsInNewDoctor: {}, wrongFieldsInEditDoctor: {},
    myDoctors: {
        "maxPage": 12, currentPage: 4, queryParams: {}, "resultSet": [{
            vacations: [], "doctor_id": 2, "firstName": "2", "lastName": "Pereira",
            "startedWorking": 1962, "image": "photo1", "rating": 0, "services": "adfaf",
            "courses": "al;kdfja;lkdfj", "reviewsNumber": 0,
            "description": "t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is",
            "education": "adfadf", "kids": false, "home": false, "price": 100,
            "doctorprofile_id": 3, "reviews": null, "created": 1461587533000, "specialities": null,
            "specialitiesInString": "Anotomia Patologica", "clinics": [{
                "id": {"clinic_id": 1, "doctor_id": 2},
                "commercial_name": "1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd",
                "address": "Braga,Avenida General Norton de Matos, 13-2º", "image": "sony",
                "price": 100
            }], "state": "ACTIVE", "regions": null
        }, {
            vacations: [], "doctor_id": 3, "firstName": "3", "lastName": "Pereira",
            "startedWorking": 1962, "image": "photo1", "rating": 0, "services": "adfadfa",
            "courses": "al;kdfja;lkdfj", "reviewsNumber": 0,
            "description": "t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is",
            "education": "sfgsfg", "kids": false, "home": true, "price": 132, "doctorprofile_id": 1,
            "reviews": null, "created": 1461587533000, "specialities": null,
            "specialitiesInString": "Anotomia Patologica", "clinics": [{
                "id": {"clinic_id": 1, "doctor_id": 3},
                "commercial_name": "1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd",
                "address": "Braga,Avenida General Norton de Matos, 13-2º", "image": "sony",
                "price": 132
            }], "state": "ACTIVE", "regions": null
        }, {
            vacations: [], "doctor_id": 1, "firstName": "1", "lastName": "Pereira",
            "startedWorking": 1962, "image": "photo1", "rating": 0, "services": "adfafd",
            "courses": "al;kdfja;lkdfj", "reviewsNumber": 0,
            "description": "t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is",
            "education": "adfaf", "kids": false, "home": false, "price": 100, "doctorprofile_id": 4,
            "reviews": null, "created": 1461587533000, "specialities": null,
            "specialitiesInString": "Anotomia Patologica", "clinics": [{
                "id": {"clinic_id": 67, "doctor_id": 1}, "commercial_name": "67 67 Cliave",
                "address": "Braga,Vila Nova de Famalicão,Avenida 25 de Abril, 601", "image": "null",
                "price": 100
            }, {
                "id": {"clinic_id": 1, "doctor_id": 1},
                "commercial_name": "1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd",
                "address": "Braga,Avenida General Norton de Matos, 13-2º", "image": "sony",
                "price": 100
            }], "state": "ACTIVE", "regions": null
        }]
    },

    newDoctor: {
        "state": {}, vacations: [], specialities: [], doctorprofile_id: "", firstName: "",
        lastName: "", courses: "", education: "", services: "", "schedule": {
            "schedule_id": null,

            "doctorProfile": null, "created": null, "startingFrom": null, "validity": null,
            "days": []
        }, allIntervals: [], startedWorking: "", description: "", price: "", stateName: ""
    },

    doctorEdit: {
        "state": {}, vacations: [], specialities: [], doctorprofile_id: "", firstName: "",
        lastName: "", courses: "", education: "", services: "", "schedule": {
            "schedule_id": null,

            "doctorProfile": null, "created": null, "startingFrom": null, "validity": null,
            "days": []
        }, allIntervals: [], startedWorking: "", description: "", price: "", stateName: ""
    }, doctorEditFlag: false, addDoctor: false, doctorsState: {
        speciality_id: undefined, doctor_id: undefined, showInSearch: undefined, kids: undefined,
        home: undefined, orderBy: undefined
    },

    userInfo: {email: ""}, clinicInfo: {
        "clinic_id": null, "commercial_name": "",
        "address": "Braga,Avenida General Norton de Matos, 13-2º", "gps_coord": "",
        "image": "clinic1", "rating": 0, "reviewsNumber": 0, "map": null, "network": true,
        "description": "", "schedule": "", "official_name": null, "nif": null, "cae": null,
        "postcode": null, "phone": null, "fax": null, "telemovel": null, "email": null, "web": null,
        "created": null, "reviews": [], "promos": [], "doctors": null, "regions": {},
        "specialities": [], "state": {}, "insuranceCompanies": []
    }, wrongFieldsInMyClinicInfo: {}, wrongFieldsInMyUserInfo: {},
    insuranceCompaniesOptions: [{"value": '1', "label": "Insurance1111"},
        {"value": '2', "label": "Insurance 222"}], appointmentsFilter: {
        phone: undefined, patientFoundName: undefined
    }, appointments: {
        "maxPage": 2, currentPage: 1, queryParams: {}, "resultSet": [{
            "id": 9, "startTime": 1469448000000, "doctorName": "1 Pereira", "doctorProfileId": 8,
            "patientName": "Aleksandr", "patientPhone": "1111111111",
            "patientEmail": "demchine@gmail.com", "state": "ACTIVE"
        }, {
            "id": 10, "startTime": 1473076800000, "doctorName": "1 Pereira", "doctorProfileId": 8,
            "patientName": "Alpacic", "patientPhone": "1235765689",
            "patientEmail": "demchine@gmail.com", "state": "ACTIVE"
        }, {
            "id": 11, "startTime": 1471867800000, "doctorName": "1 Pereira", "doctorProfileId": 8,
            "patientName": "mmmmm", "patientPhone": "3453433333",
            "patientEmail": "demchine@gmail.com", "state": "ACTIVE"
        }, {
            "id": 13, "startTime": 1473077400000, "doctorName": "1 Pereira", "doctorProfileId": 8,
            "patientName": "sdDsd", "patientPhone": "1234567890",
            "patientEmail": "demchine@mail.ru", "state": "deleted"
        }]
    }, editAppointmentFlag: -1,

    reviews: {
        'totalFound': 2,
        'currentPage': 55,
        'maxPage': 100,
        'queryParams': {},
        'resultSet': [
            {
                'clinicReview': {
                    'review_id': 1,
                    'score': 4,
                    'created': '12/12/2016',
                    'reviewText': 'kafdsjkhfajlkajklfjklaajkljkvjkalfacfjkljlkfcjkladfcvajjklavfjkafvjkavfjkajkasdfvajlajkalfmlaklkajflaafdkjvlkjamvjafmkalvajdfa'
                },
                'doctorReview': {
                    'review_id': 2,
                    'score': 5,
                    'created': '12/12/2016',
                    'doctorProfileId': 15,
                    'doctorName': 'Tiago Jose Maria Pereira',
                    'doctorSpeciality': 'Cirurgião',
                    'authorName': 'Alex Demchine',
                    'reviewText': 'kafdsjkhfajlkajklfjklaajkljkvjkalfacfjkljlkfcjkladfcvajjklavfjkafvjkavfjkajkasdfvajlajkalfmlaklkajflaafdkjvlkjamvjafmkalvajdfa'
                }
            },
            {
                'clinicReview': {
                    'review_id': 3,
                    'score': 1,
                    'created': '18/12/2016',
                    'reviewText': 'bla bla bla bla bla about clinic'
                },
                'doctorReview': {
                    'review_id': 4,
                    'score': 2,
                    'created': '18/12/2016',
                    'doctorProfileId': 20,
                    'doctorName': 'iBolit',
                    'doctorSpeciality': 'Cirurgião',
                    'authorName': 'Stupid animal',
                    'reviewText': 'a lot of bla bla bla bla bla about doctor'
                }
            }
        ]
    }, reviewsFilter: {},


    discounts: {
    "queryParams": {
        "beginning": "2016-11-01",
        "orderBy": "date",
        "end": "2017-02-19",
        "specialityId": "-1"
    },
    "currentPage": 13,
    "maxPage": 100,
    "resultSet": [
        {
            "id": 1,
            "specialitiesInString": "Cirurgia Geral, Pneumologia",
            "specialities": [
              {"speciality_id": 7, "specName": "Cirurgia Geral", "locale": "pt_PT" },
              {"speciality_id": 40, "specName": "Pneumologia", "locale": "pt_PT" },
              {"speciality_id": 46, "specName": "Urologia", "locale": "pt_PT"}
            ],
            "image": "lkjafjklfadljkfaj",
            "title": "This is title",
            "text": "Nam aliquet cursus leo, quis tincidunt dolor dictum sed. Nullam malesuada ut libero ut suscipit. Aliquam porttitor odio nec risus eleifend, quis aliquam dolor ornare. Nulla consequat metus a rutrum vulputate. Curabitur nec finibus ligula, sit amet volutpat ipsum. Ut a sagittis tortor. Maecenas ex neque, gravida eget tempus sit amet, iaculis sed mi. Pellentesque eget volutpat nibh, a viverra augue. Etiam massa purus, cursus id diam non, placerat vulputate ante. Proin ullamcorper magna nec eros dictum, quis cursus est maximus. Interdum et malesuada fames ac ante ipsum primis in faucibus. Vivamus cursus, diam porttitor posuere cursus, nisl nulla vestibulum nunc, nec bibendum nunc mauris eu libero.",
            "created": "12/12/2016",
            "validFrom": "01/03/2017",
            "validTo": "20/03/2017",
            "stateName": "ACTIVE"
        },
        {
            "id": 2,
            "specialitiesInString": "Oftalmologia, Ortopedia",
            "specialities": [
              {"speciality_id": 34, "specName": "Oftalmologia", "locale": "pt_PT" },
              {"speciality_id": 36, "specName": "Ortopedia", "locale": "pt_PT" }
            ],
            "image": "lkjafjklfadljkfaj",
            "title": "This is a huge title, a lot of stupid words. Really really huge title. We wrote it just for checking our title width. Will it break something? Who knows...",
            "text": "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer lobortis ornare felis sit amet iaculis. Mauris ligula eros, commodo sit amet bibendum eget, sodales ac nibh. Nunc erat odio, blandit ut fringilla vel, pharetra a mauris. Duis molestie tempus quam blandit dapibus. Quisque lectus magna, congue venenatis justo ac, facilisis fringilla enim. Curabitur volutpat erat eu enim maximus, id porta sem mollis. Donec vel nisi non lorem tempus fringilla. Proin finibus tincidunt velit at porta.",
            "created": "12/12/2016",
            "validFrom": "01/04/2017",
            "validTo": "19/04/2017",
            "stateName": "ACTIVE"
        }
      ]
    }, discountsFilter: {},
    wrongFieldsInNewDiscount: {}, wrongFieldsInEditDiscount: {},
    newDiscount: {
      specialities: []
    }, editDiscount: {specialities: []}

};

function loadSpecialitiesFromServer(callback) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/specialities", dataType: 'json', cache: false, success: function (data) {
            var specialitiesOptions = [];
            for (var i = 0; i < data.length; i++) {
                specialitiesOptions.push(new option(data[i].speciality_id, data[i].specName))
            }
            ;
            callback(specialitiesOptions);
        }.bind(this), error: function (xhr, status, err) {
            // console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function getInsuranceCompanies(callback) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/inscompanies", dataType: 'json', headers: {
            'Accept': 'application/json', 'Content-Type': 'application/json'
        }, type: 'GET', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                options.push(new option(data[i].id, data[i].name))
            }
            ;
            callback(options);
        }.bind(this), error: function (xhr, status, err) {
            // console.error(xhr, status, err);
        }.bind(this)
    });
}

function loadMyDocsFromServer(callback1) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/clinic_administration/doctors", dataType: 'json', cache: false,
        success: function (data) {
            var optionsDoctors = [];
            for (var i = 0; i < data.length; i++) {
                optionsDoctors.push(new option(data[i].doctorprofile_id,
                    data[i].firstName + " " + data[i].lastName))
            };
            callback1(data);
        }.bind(this), error: function (xhr, status, err) {
            // console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function loadDoctorsOptionsFromServer(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/doctorOptions", dataType: 'json', cache: false, success: function (data) {
            callback1(callback2(data));
        }.bind(this), error: function (xhr, status, err) {
            // console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function loadMyAppointmentsFromServer(callback1) {

    $.ajax({
        url: "/api/clinic_administration/appointments", dataType: 'json', cache: false,
        success: function (data) {

            callback1(data);

        }.bind(this), error: function (xhr, status, err) {
            // console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}
//
// export function loadDiscountsFromServer(callback1) {
//   $.ajax({
//     url: "/api/clinic_administration/discounts",
//     dataType: 'json',
//     cache: false,
//     success: function (data) {
//       callback1(data);
//     }.bind(this),
//     error: function (xhr, status, err) {
//       console.error(this.props.url, status, err.toString());
//     }.bind(this)
//   });
// }

function loadReviewsFromServer(callback1) {

    $.ajax({
        url: '/api/clinic_administration/reviews',
        dataType: 'json',
        cache: false,
        success: function (data) {
            callback1(data);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

window.__INITIAL_STATE__ = initialState;

const store = createStore(setTabReducer, window.__INITIAL_STATE__);

function makeAlertFailInvisible() {
    var headerNode = document.getElementById("fail-header");
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    var textNode = document.getElementById("fail-text");
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    var el = document.getElementById("fail-alert");
    el.classList.add("invisible");
}

function init() {
    document.getElementById("fail-alert-close").addEventListener("click",
        hideMessage.bind(null, 'fail'));
    document.getElementById("success-alert-close").addEventListener("click",
        hideMessage.bind(null, 'success'));
    document.getElementById("confirm-alert-close").addEventListener("click",
        hideMessage.bind(null, 'confirm'));
    document.getElementById("fail-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'fail'));
    document.getElementById("success-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'success'));
    document.getElementById("confirm-alert-closeButton").addEventListener("click",
        hideMessage.bind(null, 'confirm'));

    loadSpecialitiesFromServer(specDispatcher.bind(null, store));
    loadMyDocsFromServer(myDocsDispatcher.bind(null, store));
    loadDoctorsOptionsFromServer(store.dispatch, setDocOptionsCreator);
    loadMyAppointmentsFromServer(appointmentsDispatcher.bind(null, store));
    getInsuranceCompanies(insDispatcher.bind(null, store));
    loadReviewsFromServer(reviewsDispatcher.bind(null, store));
}

var history = createBrowserHistory();
//var history = createHashHistory();
history.listen(() => fetch(store, location));

ReactDOM.render(
  <Provider store={store}>
    <Router history={history}>
        <Route path="/" component={Appointments}/>
        <Route path="/clinic_administration/" component={Appointments}/>
        <Route path="/clinic_administration/doctors" component={Doctors}/>
        <Route path="/clinic_administration/info" component={Info}/>
        <Route path="/clinic_administration/appointments" component={Appointments}/>
        <Route path='/clinic_administration/reviews' component={ReviewsPage}/>
        <Route path="/clinic_administration/discounts" component={DiscountsPage}/>
    </Router>
</Provider>, document.getElementById("react_target"));
