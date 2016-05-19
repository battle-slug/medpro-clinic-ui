var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;

require("../sass/full.scss");

import MyDoctors from './components/clinicadmin/mydoctors.js';
import MyInfo from './components/clinicadmin/myinfo.js';
import Appointments from './components/clinicadmin/appointments.js';
import Promocoes from './components/clinicadmin/promocoes.js';
import Estatistica from './components/clinicadmin/estatistica.js';
import { hashHistory } from 'react-router';
import {specDispatcher, docOptionsDispatcher, myDocsDispatcher} from './components/clinicadmin/dispatchers.js'
import {setTabReducer} from './components/clinicadmin/reducers.js'
import {URL_MYINFO, URL_MYDOCTORS} from './components/clinicadmin/constants.js'
var createStore = require('redux').createStore;
//import {tabCreator, setSpecCreator} from './components/clinicadmin/actions.js'

window.onload = init;

var initialState = {
    tab: 2,
    optionsSpec: [],
    optionsDoctors: [],
    newDoctor: {
        specialities: [],
        firstName: "",
        lastName: "",
        courses: "",
        education: "",
        services: "",
        startedWorking: "",
        description: "",
        price: ""
    },
    doctorEdit: {},
    doctorEditFlag: false,
    addDoctor: false,
    doctorsState: {
        speciality_id: undefined,
        doctor_id: undefined,
        showInSearch: 'all',
        kids: 'all',
        home: 'all',
        orderBy: 'lastname'
    },
    tab: URL_MYDOCTORS
};

function loadSpecialitiesFromServer(callback) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/specialities",
        dataType: 'json',
        cache: false,
        success: function (data) {
            var optionsSpec = [];
            for (var i = 0; i < data.length; i++) {
                optionsSpec.push(new option(data[i].speciality_id, data[i].specName, '#6BB476'))
            }
            ;
            callback(optionsSpec);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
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
        url: "/api/mydoctors",
        dataType: 'json',
        cache: false,
        success: function (data) {
            var optionsDoctors = [];
            for (var i = 0; i < data.length; i++) {
                optionsDoctors.push(new option(data[i].doctor_id, data[i].firstName + " " + data[i].lastName, '#6BB476'))
            }
            ;
            callback1(data);
            callback2(optionsDoctors);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}


window.__INITIAL_STATE__ = initialState;


const store = createStore(setTabReducer, window.__INITIAL_STATE__);

function init() {
    loadSpecialitiesFromServer(specDispatcher.bind(null, store));
    loadMyDocsFromServer(myDocsDispatcher.bind(null, store), docOptionsDispatcher.bind(null, store));
};

ReactDOM.render(
    <Provider store={store}>
        <Router history={hashHistory}>
            <Route path="/" component={MyInfo}/>
            <Route path="/mydoctors" component={MyDoctors}/>
            <Route path="/myinfo" component={MyInfo}/>
            <Route path="/marcasoes" component={Appointments}/>
            <Route path="/promocoes" component={Promocoes}/>
            <Route path="/estatistica" component={Estatistica}/>
        </Router>
    </Provider>,
    document.getElementById("container")
)