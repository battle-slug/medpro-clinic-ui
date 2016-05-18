var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var createBrowserHistory = require('history/lib/createBrowserHistory');
var Provider = require('react-redux').Provider;


import store from './components/store.js'
import Index from './components/index.js'
import Schedule from './components/schedule.js'
import Clin from './components/clinicpage.js'
import Doc from './components/doctorpage.js'
import Clinics from './components/clinicssearch.js'
import Doctors from './components/doctorssearch.js'
import Promos from './components/promospage.js'
import Register from './components/register.js'
import RegistrationSuccessful from './components/registrationSuccessful.js'
import SchedulingSuccessful from './components/schedulingSuccessful.js'
import {fetch, loadRegionsFromServer, loadSpecialitiesFromServer} from './components/utils.js'
import {regDispatcher, specDispatcher} from './components/dispatchers.js'

window.onload = init;

function init() {
    loadRegionsFromServer(regDispatcher);
    loadSpecialitiesFromServer(specDispatcher);
};

var initialState = {
    location: {
        hash: "",
        search: "",
        pathname: "/",
        port: "8080",
        hostname: "localhost",
        host: "localhost:8080",
        protocol: "http:",
        origin: "http://localhost:8080",
        href: "http://localhost:8080/",
        ancestorOrigins: {}
    },
    doctors: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    clinics: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    promos: {
        totalFound: 0,
        currentPage: 0,
        maxPage: 0,
        specialityDescription: 0,
        resultList: []
    },
    home: 'all',
    kids: 'all',
    searchType: "doctors",
    orderBy: "rating",
    network: 'all',
    region: {
        region_id: "all",
        regName: ""
    },
    speciality: {
        speciality_id: "all",
        specName: "",
        locale: "pt_PT"
    },
    optionsReg: [],
    optionsSpec: [],
    doctor: {
        clinics: [],
        specialities: [],
        reviews: []
    }
};

window.__INITIAL_STATE__ = initialState;

var history = createBrowserHistory();
history.listen(() => fetch(location));

ReactDOM.render(
    <Provider store={store}>
        <Router history={history}>
            <Route path="/" component={Index}/>
            <Route path="/search/doctors" component={Doctors}/>
            <Route path="/search/clinics" component={Clinics}/>
            <Route path="/clinics/:clinic_id" component={Clin}/>
            <Route path="/doctors/:doctor_id" component={Doc}/>
            <Route path="/schedule" component={Schedule}/>
            <Route path="/scheduling_successful" component={SchedulingSuccessful}/>
            <Route path="/promos" component={Promos}/>
            <Route path="/register" component={Register}/>
            <Route path="/registration_successful" component={RegistrationSuccessful}/>
        </Router>
    </Provider>,
    document.getElementById("container")
)