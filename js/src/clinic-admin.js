var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;
var createBrowserHistory = require('history/lib/createBrowserHistory');
//import { createHashHistory } from 'history';
var moment = require('moment');
require('moment/locale/pt');
require('../../sass/full.scss');

import MyDoctors from './components/clinicadmin/myDoctorsPage.js';
import MyInfo from './components/clinicadmin/myInfo.js';
import MyAppointments from './components/clinicadmin/myAppointmentsPage.js';
import ReviewsPage from './components/clinicadmin/ReviewsPage.js';

import {specDispatcher, docOptionsDispatcher, myDocsDispatcher, insDispatcher, appointmentsDispatcher, reviewsDispatcher} from './components/clinicadmin/dispatchers.js'
import {setTabReducer} from './components/clinicadmin/reducers.js'
import {URL_MYINFO, URL_MYDOCTORS, URL_ROOT} from './components/clinicadmin/constants.js'
import {hideMessage, fetch} from './components/clinicadmin/utils.js'
var createStore = require('redux').createStore;
//import {tabCreator, setSpecCreator} from './components/clinicadmin/actions.js'

window.onload = init;

var initialState = {
    tab: window.location.pathname, optionsSpec: [{'value': 1, 'label': 'Anatomia Patológica'},
        {'value': 2, 'label': 'Anestesiologia'}, {
            'value': 3, 'label': 'Angiologia e Cirurgia Vascular'
        }, {'value': 4, 'label': 'Cardiologia'}, {'value': 5, 'label': 'Cardiologia Pediátrica'}, {
            'value': 6, 'label': 'Cirurgia Cardiotorácica'
        }, {'value': 7, 'label': 'Cirurgia Geral'}, {'value': 8, 'label': 'Cirurgia Maxilo-Facial'},
        {
            'value': 9, 'label': 'Cirurgia Pediátrica'
        }, {'value': 10, 'label': 'Cirurgia Plástica Reconstrutiva e Estética'}, {
            'value': 11, 'label': 'Dermato-Venereologia'
        }, {'value': 12, 'label': 'Doenças Infecciosas'}, {'value': 13, 'label': 'Endocrinologia'},
        {
            'value': 14, 'label': 'Nutrição'
        }, {'value': 15, 'label': 'Estomatologia'}, {'value': 16, 'label': 'Gastrenterologia'}, {
            'value': 17, 'label': 'Genética Médica'
        }, {'value': 18, 'label': 'Ginecologia/Obstetrícia'},
        {'value': 19, 'label': 'Imunoalergologia'}, {
            'value': 20, 'label': 'Imunohemoterapia'
        }, {'value': 21, 'label': 'Hematologia Clínica'},
        {'value': 22, 'label': 'Medicina Desportiva'}, {
            'value': 23, 'label': 'Medicina do Trabalho'
        }, {'value': 24, 'label': 'Medicina Física e de Reabilitação'}, {
            'value': 25, 'label': 'Medicina Geral e Familiar'
        }, {'value': 26, 'label': 'Medicina Interna'}, {'value': 27, 'label': 'Medicina Legal'}, {
            'value': 28, 'label': 'Medicina Nuclear'
        }, {'value': 29, 'label': 'Medicina Tropical'}, {'value': 30, 'label': 'Nefrologia'}, {
            'value': 31, 'label': 'Neurocirurgia'
        }, {'value': 32, 'label': 'Neurologia'}, {'value': 33, 'label': 'Neurorradiologia'}, {
            'value': 34, 'label': 'Oftalmologia'
        }, {'value': 35, 'label': 'Oncologia Médica'}, {'value': 36, 'label': 'Ortopedia'}, {
            'value': 37, 'label': 'Otorrinolaringologia'
        }, {'value': 38, 'label': 'Patologia Clínica'}, {'value': 39, 'label': 'Pediatria'}, {
            'value': 40, 'label': 'Pneumologia'
        }, {'value': 41, 'label': 'Psiquiatria'}, {
            'value': 42, 'label': 'Psiquiatria da Infância e da Adolescência'
        }, {'value': 43, 'label': 'Radiologia'}, {'value': 44, 'label': 'Radioncologia'}, {
            'value': 45, 'label': 'Reumatologia'
        }, {'value': 46, 'label': 'Urologia'}, {'value': 47, 'label': 'Medicina Dentária'}],
    optionsDoctors: [{'value': 2, 'label': '2222 Pereira'}, {'value': 3, 'label': '33333 Pereira'},
        {
            'value': 1, 'label': '11111 Pereira'
        }], newAppointment: {
        'id': null, 'startTime': null, 'endTime': null, 'comments': null, 'confirmed': null,
        'cancelTime': null, 'cancelledByPatient': null, 'occuredByClinic': null,
        'doctorProfileId': null, 'patient': {id: null},

    }, editAppointment: {
        'id': null, 'startTime': null, 'endTime': null, 'comments': null, 'confirmed': null,
        'cancelTime': null, 'cancelledByPatient': null, 'occuredByClinic': null,
        'doctorProfile': {}, 'doctorProfileId': null, 'patient': {}
    }, editAppointmentTempFields: {}, newDoctor: {
        vacations: [], 'doctorprofile_id': null, 'startedWorking': '', 'image': null,
        'rating': null, 'services': '', 'courses': '', 'nif': '', 'reviewsNumber': null,
        'description': '', 'education': '', 'kids': false, 'home': false, 'price': '',
        'specialitiesInString': '', 'reviews': [], 'clinic': null, 'created': null,
        'doctorBase': null, 'specialities': [], 'state': null, 'region': null, 'schedule': {
            'schedule_id': null, 'doctorProfile': null, 'created': null, 'startingFrom': null,
            'validity': null, 'days': []
        }, 'clinic_id': null, 'doctor_id': -1, 'firstName': '', 'lastName': '', 'stateName': null,
        'name': '', 'region_id': null, 'allIntervals': []
    }, wrongFieldsInNewDoctor: {
        //firstNameWrong: true,
        //lastNameWrong: true,
        //nifWrong: true,
        //priceWrong: true,
        //descriptionWrong: true,
        //startedWorkingWrong: true,
        //servicesWrong: true,
        //educationWrong: true
    }, wrongFieldsInEditDoctor: {},
    myDoctors: {'maxPage': 12, currentPage: 4, queryParams: {}, 'resultSet': [{
        vacations: [], 'doctor_id': 2, 'firstName': '2', 'lastName': 'Pereira',
        'startedWorking': 1962, 'image': 'test', 'rating': 0, 'services': 'adfaf',
        'courses': 'al;kdfja;lkdfj', 'reviewsNumber': 0,
        'description': 't is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is',
        'education': 'adfadf', 'kids': false, 'home': false, 'price': 100, 'doctorprofile_id': 3,
        'reviews': null, 'created': 1461587533000, 'specialities': null,
        'specialitiesInString': 'Anotomia Patologica', 'clinics': [{
            'id': {'clinic_id': 1, 'doctor_id': 2},
            'commercial_name': '1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd',
            'address': 'Braga,Avenida General Norton de Matos, 13-2º', 'image': 'sony', 'price': 100
        }], 'state': 'ACTIVE', 'regions': null
    }, {
        vacations: [], 'doctor_id': 3, 'firstName': '3', 'lastName': 'Pereira',
        'startedWorking': 1962, 'image': 'test', 'rating': 0, 'services': 'adfadfa',
        'courses': 'al;kdfja;lkdfj', 'reviewsNumber': 0,
        'description': 't is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is',
        'education': 'sfgsfg', 'kids': false, 'home': true, 'price': 132, 'doctorprofile_id': 1,
        'reviews': null, 'created': 1461587533000, 'specialities': null,
        'specialitiesInString': 'Anotomia Patologica', 'clinics': [{
            'id': {'clinic_id': 1, 'doctor_id': 3},
            'commercial_name': '1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd',
            'address': 'Braga,Avenida General Norton de Matos, 13-2º', 'image': 'sony', 'price': 132
        }], 'state': 'ACTIVE', 'regions': null
    }, {
        vacations: [], 'doctor_id': 1, 'firstName': '1', 'lastName': 'Pereira',
        'startedWorking': 1962, 'image': 'test', 'rating': 0, 'services': 'adfafd',
        'courses': 'al;kdfja;lkdfj', 'reviewsNumber': 0,
        'description': 't is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is',
        'education': 'adfaf', 'kids': false, 'home': false, 'price': 100, 'doctorprofile_id': 4,
        'reviews': null, 'created': 1461587533000, 'specialities': null,
        'specialitiesInString': 'Anotomia Patologica', 'clinics': [{
            'id': {'clinic_id': 67, 'doctor_id': 1}, 'commercial_name': '67 67 Cliave',
            'address': 'Braga,Vila Nova de Famalicão,Avenida 25 de Abril, 601', 'image': 'null',
            'price': 100
        }, {
            'id': {'clinic_id': 1, 'doctor_id': 1},
            'commercial_name': '1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd',
            'address': 'Braga,Avenida General Norton de Matos, 13-2º', 'image': 'sony', 'price': 100
        }], 'state': 'ACTIVE', 'regions': null
    }]},

    doctorEdit: {
        vacations: [], specialities: [], doctorprofile_id: '', firstName: '', lastName: '',
        courses: '', education: '', services: '', 'schedule': {
            'schedule_id': null,

            'doctorProfile': null, 'created': null, 'startingFrom': null, 'validity': null,
            'days': []
        }, allIntervals: [], startedWorking: '', description: '', price: '', stateName: ''
    }, doctorEditFlag: false, addDoctor: false, doctorsState: {
        speciality_id: undefined, doctor_id: undefined, showInSearch: 'all', kids: 'all',
        home: 'all', orderBy: 'lastname'
    },

    userInfo: {email: ''}, clinicInfo: {
        'clinic_id': null, 'commercial_name': '',
        'address': 'Braga,Avenida General Norton de Matos, 13-2º', 'gps_coord': '', 'image': null,
        'rating': 0, 'reviewsNumber': 0, 'map': null, 'network': true, 'description': '',
        'schedule': '', 'official_name': null, 'nif': null, 'cae': null, 'postcode': null,
        'phone': null, 'fax': null, 'telemovel': null, 'email': null, 'web': null, 'created': null,
        'reviews': [], 'promos': [], 'doctors': null, 'regions': {}, 'specialities': [],
        'state': {}, 'insuranceCompanies': []
    }, wrongFieldsInMyClinicInfo: {}, wrongFieldsInMyUserInfo: {},
    optionsIns: [{'value': '1', 'label': 'Insurance1111'},
        {'value': '2', 'label': 'Insurance 222'}],
        appointmentsFilter: {
        phone: '', patientFoundName: ''
    },
    appointments: {
        'maxPage': 2, currentPage: 1, queryParams: {}, 'resultSet': [{
            'id': 9, 'startTime': 1469448000000, 'doctorName': '1 Pereira', 'doctorProfileId': 8,
            'patientName': 'Aleksandr', 'patientPhone': '1111111111',
            'patientEmail': 'demchine@gmail.com', 'state': 'ACTIVE'
        }, {
            'id': 10, 'startTime': 1473076800000, 'doctorName': '1 Pereira', 'doctorProfileId': 8,
            'patientName': 'Alpacic', 'patientPhone': '1235765689',
            'patientEmail': 'demchine@gmail.com', 'state': 'ACTIVE'
        }, {
            'id': 11, 'startTime': 1471867800000, 'doctorName': '1 Pereira', 'doctorProfileId': 8,
            'patientName': 'mmmmm', 'patientPhone': '3453433333',
            'patientEmail': 'demchine@gmail.com', 'state': 'ACTIVE'
        }, {
            'id': 13, 'startTime': 1473077400000, 'doctorName': '1 Pereira', 'doctorProfileId': 8,
            'patientName': 'sdDsd', 'patientPhone': '1234567890',
            'patientEmail': 'demchine@mail.ru', 'state': 'deleted'
        }]
    }, editAppointmentFlag: -1,
        // reviews: {
        //   'maxPage': 100,
        //   'currentPage': 56,
        //   'queryParams': {},
        //   'resultList': [
        //     {'id': 10, 'doctorName': 'Tiago Jose Maria Pereira', 'doctorSpeciality': 'Cirurgião', 'patientName': 'Alyona Goryushina',
        //     'patientEmail': 'birra05@mail.ru', 'patientPhone': '+79267055862'},
        //     {'id': 11, 'doctorName': 'Alexis Kurilov', 'doctorSpeciality': 'Cirurgião', 'patientName': 'Alex Demchine',
        //     'patientEmail': 'mail@mail.ru', 'patientPhone': '+15551234567'},
        //     {'id': 12, 'doctorName': 'Very long long long almost endless name', 'doctorSpeciality': 'Cirurgião', 'patientName': 'Patient name',
        //     'patientEmail': '1234567mail@mail.ru', 'patientPhone': '77979879797977'}]
        // },
        reviews: {
          'totalFound': 1,
          'currentPage': 1,
          'maxPage': 1,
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
        }
      //   // ,
      //   // {
      //   //   'clinicReview': {
      //   //     'review_id': 3,
      //   //     'score': 1,
      //   //     'created': '18/12/2016',
      //   //     'reviewText': 'bla bla bla bla bla about clinic'
      //   //   },
      //   //   'doctorReview': {
      //   //     'review_id': 4,
      //   //     'score': 2,
      //   //     'created': '18/12/2016',
      //   //     'doctorProfileId': 20,
      //   //     'doctorName': 'iBolit',
      //   //     'doctorSpeciality': 'Cirurgião',
      //   //     'authorName': 'Stupid animal',
      //   //     'reviewText': 'a lot of bla bla bla bla bla about doctor'
      //   //   }
      //   // }
      ]
    }, reviewsFilter: {}
};

function loadSpecialitiesFromServer(callback) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: '/api/specialities', dataType: 'json', cache: false, success: function (data) {
            var optionsSpec = [];
            for (var i = 0; i < data.length; i++) {
                optionsSpec.push(new option(data[i].speciality_id, data[i].specName))
            };
            callback(optionsSpec);
        }.bind(this), error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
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
        url: '/api/inscompanies', dataType: 'json', headers: {
            'Accept': 'application/json', 'Content-Type': 'application/json'
        }, type: 'GET', cache: false, success: function (data) {
            var options = [];
            for (var i = 0; i < data.length; i++) {
                options.push(new option(data[i].id, data[i].name))
            }
            ;
            callback(options);
        }.bind(this), error: function (xhr, status, err) {
            console.error(xhr, status, err);
        }.bind(this)
    });
}

function loadMyDocsFromServer(callback1, callback2) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: '/api/clinic_administration/doctors', dataType: 'json', cache: false, success: function (data) {
            var optionsDoctors = [];
            for (var i = 0; i < data.length; i++) {
                optionsDoctors.push(new option(data[i].doctorprofile_id,
                    data[i].firstName + ' ' + data[i].lastName))
            }
            ;
            callback1(data);
            callback2(optionsDoctors);
        }.bind(this), error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

function loadMyAppointmentsFromServer(callback1) {

    $.ajax({
        url: '/api/clinic_administration/appointments', dataType: 'json', cache: false,
        success: function (data) {

            callback1(data);

        }.bind(this), error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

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
    var headerNode = document.getElementById('fail-header');
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    var textNode = document.getElementById('fail-text');
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    var el = document.getElementById('fail-alert');
    el.classList.add('invisible');
}

function init() {
    document.getElementById('fail-alert-close').addEventListener('click',
        hideMessage.bind(null, 'fail'));
    document.getElementById('success-alert-close').addEventListener('click',
        hideMessage.bind(null, 'success'));
    document.getElementById('confirm-alert-close').addEventListener('click',
        hideMessage.bind(null, 'confirm'));
    document.getElementById('fail-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'fail'));
    document.getElementById('success-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'success'));
    document.getElementById('confirm-alert-closeButton').addEventListener('click',
        hideMessage.bind(null, 'confirm'));

    loadSpecialitiesFromServer(specDispatcher.bind(null, store));
    loadMyDocsFromServer(myDocsDispatcher.bind(null, store),
        docOptionsDispatcher.bind(null, store));
    loadMyAppointmentsFromServer(appointmentsDispatcher.bind(null, store));
    loadReviewsFromServer(reviewsDispatcher.bind(null, store));
    getInsuranceCompanies(insDispatcher.bind(null, store));
}

var history = createBrowserHistory();
//var history = createHashHistory();
history.listen(() => fetch(store, location));

ReactDOM.render(<Provider store={store}>
    <Router history={history}>
        <Route path='/' component={MyAppointments}/>
        <Route path='/clinic_administration/' component={MyAppointments}/>
        <Route path='/clinic_administration/mydoctors' component={MyDoctors}/>
        <Route path='/clinic_administration/myinfo' component={MyInfo}/>
        <Route path='/clinic_administration/appointments' component={MyAppointments}/>
        <Route path='/clinic_administration/reviews' component={ReviewsPage}/>
    </Router>
</Provider >, document.getElementById('react_target'));
