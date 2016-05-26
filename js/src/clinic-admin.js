var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Provider = require('react-redux').Provider;

require("../../sass/full.scss");

import MyDoctors from './components/clinicadmin/mydoctors.js';
import MyInfo from './components/clinicadmin/myinfo.js';
import { hashHistory } from 'react-router';
import {specDispatcher, docOptionsDispatcher, myDocsDispatcher} from './components/clinicadmin/dispatchers.js'
import {setTabReducer} from './components/clinicadmin/reducers.js'
import {URL_MYINFO, URL_MYDOCTORS} from './components/clinicadmin/constants.js'
var createStore = require('redux').createStore;
//import {tabCreator, setSpecCreator} from './components/clinicadmin/actions.js'

window.onload = init;

var initialState = {
    tab: 2,
    optionsSpec: [{"value":1,"label":"Anatomia Patológica","color":"#6BB476"},{"value":2,"label":"Anestesiologia","color":"#6BB476"},{"value":3,"label":"Angiologia e Cirurgia Vascular","color":"#6BB476"},{"value":4,"label":"Cardiologia","color":"#6BB476"},{"value":5,"label":"Cardiologia Pediátrica","color":"#6BB476"},{"value":6,"label":"Cirurgia Cardiotorácica","color":"#6BB476"},{"value":7,"label":"Cirurgia Geral","color":"#6BB476"},{"value":8,"label":"Cirurgia Maxilo-Facial","color":"#6BB476"},{"value":9,"label":"Cirurgia Pediátrica","color":"#6BB476"},{"value":10,"label":"Cirurgia Plástica Reconstrutiva e Estética","color":"#6BB476"},{"value":11,"label":"Dermato-Venereologia","color":"#6BB476"},{"value":12,"label":"Doenças Infecciosas","color":"#6BB476"},{"value":13,"label":"Endocrinologia","color":"#6BB476"},{"value":14,"label":"Nutrição","color":"#6BB476"},{"value":15,"label":"Estomatologia","color":"#6BB476"},{"value":16,"label":"Gastrenterologia","color":"#6BB476"},{"value":17,"label":"Genética Médica","color":"#6BB476"},{"value":18,"label":"Ginecologia/Obstetrícia","color":"#6BB476"},{"value":19,"label":"Imunoalergologia","color":"#6BB476"},{"value":20,"label":"Imunohemoterapia","color":"#6BB476"},{"value":21,"label":"Hematologia Clínica","color":"#6BB476"},{"value":22,"label":"Medicina Desportiva","color":"#6BB476"},{"value":23,"label":"Medicina do Trabalho","color":"#6BB476"},{"value":24,"label":"Medicina Física e de Reabilitação","color":"#6BB476"},{"value":25,"label":"Medicina Geral e Familiar","color":"#6BB476"},{"value":26,"label":"Medicina Interna","color":"#6BB476"},{"value":27,"label":"Medicina Legal","color":"#6BB476"},{"value":28,"label":"Medicina Nuclear","color":"#6BB476"},{"value":29,"label":"Medicina Tropical","color":"#6BB476"},{"value":30,"label":"Nefrologia","color":"#6BB476"},{"value":31,"label":"Neurocirurgia","color":"#6BB476"},{"value":32,"label":"Neurologia","color":"#6BB476"},{"value":33,"label":"Neurorradiologia","color":"#6BB476"},{"value":34,"label":"Oftalmologia","color":"#6BB476"},{"value":35,"label":"Oncologia Médica","color":"#6BB476"},{"value":36,"label":"Ortopedia","color":"#6BB476"},{"value":37,"label":"Otorrinolaringologia","color":"#6BB476"},{"value":38,"label":"Patologia Clínica","color":"#6BB476"},{"value":39,"label":"Pediatria","color":"#6BB476"},{"value":40,"label":"Pneumologia","color":"#6BB476"},{"value":41,"label":"Psiquiatria","color":"#6BB476"},{"value":42,"label":"Psiquiatria da Infância e da Adolescência","color":"#6BB476"},{"value":43,"label":"Radiologia","color":"#6BB476"},{"value":44,"label":"Radioncologia","color":"#6BB476"},{"value":45,"label":"Reumatologia","color":"#6BB476"},{"value":46,"label":"Urologia","color":"#6BB476"},{"value":47,"label":"Medicina Dentária","color":"#6BB476"}],
    optionsDoctors: [{"value":2,"label":"2 Pereira","color":"#6BB476"},{"value":3,"label":"3 Pereira","color":"#6BB476"},{"value":1,"label":"1 Pereira","color":"#6BB476"}],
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
    myDoctors: [{"doctor_id":2,"firstName":"2","lastName":"Pereira","startedWorking":1962,"image":"test","rating":0,"services":"adfaf","courses":"al;kdfja;lkdfj","reviewsNumber":0,"description":"t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is","education":"adfadf","kids":false,"home":false,"price":100,"doctorprofile_id":3,"reviews":null,"created":1461587533000,"specialities":null,"specialitiesInString":"Anotomia Patologica","clinics":[{"id":{"clinic_id":1,"doctor_id":2},"commercial_name":"1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd","address":"Braga,Avenida General Norton de Matos, 13-2º","image":"sony","price":100}],"state":"ACTIVE","regions":null},{"doctor_id":3,"firstName":"3","lastName":"Pereira","startedWorking":1962,"image":"test","rating":0,"services":"adfadfa","courses":"al;kdfja;lkdfj","reviewsNumber":0,"description":"t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is","education":"sfgsfg","kids":false,"home":true,"price":132,"doctorprofile_id":1,"reviews":null,"created":1461587533000,"specialities":null,"specialitiesInString":"Anotomia Patologica","clinics":[{"id":{"clinic_id":1,"doctor_id":3},"commercial_name":"1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd","address":"Braga,Avenida General Norton de Matos, 13-2º","image":"sony","price":132}],"state":"ACTIVE","regions":null},{"doctor_id":1,"firstName":"1","lastName":"Pereira","startedWorking":1962,"image":"test","rating":0,"services":"adfafd","courses":"al;kdfja;lkdfj","reviewsNumber":0,"description":"t is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is","education":"adfaf","kids":false,"home":false,"price":100,"doctorprofile_id":4,"reviews":null,"created":1461587533000,"specialities":null,"specialitiesInString":"Anotomia Patologica","clinics":[{"id":{"clinic_id":67,"doctor_id":1},"commercial_name":"67 67 Cliave","address":"Braga,Vila Nova de Famalicão,Avenida 25 de Abril, 601","image":"null","price":100},{"id":{"clinic_id":1,"doctor_id":1},"commercial_name":"1 1 kdjfkdjfkdjfkd jfkdjfkdjfkd jfkdjfkjdkfjkdjfkdjfkdfdfdfdfd","address":"Braga,Avenida General Norton de Matos, 13-2º","image":"sony","price":100}],"state":"ACTIVE","regions":null}],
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
            console.log(JSON.stringify(optionsSpec));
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
            console.log(JSON.stringify(optionsDoctors));
            console.log(JSON.stringify(data));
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
            <Route path="/mydoctors" component={MyDoctors}/>
            <Route path="/myinfo" component={MyInfo}/>
            <Route path="/" component={MyDoctors}/>
        </Router>
    </Provider>,
    document.getElementById("container")
)