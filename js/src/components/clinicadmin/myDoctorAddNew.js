/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
import MyDoctorAddShared from './MyDoctorEditSharedComponent.js'
import {setAddDoctor, setNewDoctor, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor} from './actions.js'

var MyDoctorAddNewHidden = React.createClass({

    render: function () {
        return (

            <a className="add-edit" onClick={this.props.handleAddClick}>
                <i className="fa fa-pencil" aria-hidden="true"></i>
                <span>Adicionar novo médico</span>
            </a>


        );
    }
});

var MyDoctorAddNew = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        multi: React.PropTypes.bool,
    },

    getInitialState: function () {
        return ({
            add: false,
            searchable: true,
            multi: false,
            doctorNames: [],
            result: {
                options: []
            }
        })
    },


    onChangeNewDoctorId (value) {
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        if (value == undefined || value === '') {
            tempNewDoctor.doctor_id = -1
            tempNewDoctor.name = "";
            tempNewDoctor.image = null;
        } else {
            var name = this.findNameById(value);
            var image = this.findImageById(value);
            tempNewDoctor.doctor_id = value;
            tempNewDoctor.name = name;
            tempNewDoctor.image = image;
        }
        this.props.dispatch(setNewDoctor(tempNewDoctor));
    },

    addFieldToNewDoctor(fieldName, event) {
        if (fieldName === 'kids' || fieldName === 'home') {
            var value = event.target.checked;
        }
        else if (fieldName === 'stateName') {
            var value;
            event.target.checked ? value = 'ACTIVE' : 'inactive'
        }
        else {
            var value = event.target.value;
            this.checkValue(fieldName, event.target.value.trim());
        }

        if (this.props.newDoctor.doctorprofile_id == undefined) {
            var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
            tempNewDoctor[fieldName] = value;
            this.props.dispatch(setNewDoctor(tempNewDoctor));
        }
        else {
            var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
            tempEditDoctor[fieldName] = value;

            this.props.dispatch(setDoctorEdit(tempEditDoctor));
        }
    },

    checkValue: function (fieldName, value) {
        if (this.props.newDoctor.doctorprofile_id == undefined) {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
        }
        else {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
        }
        if ((fieldName === "firstName" || fieldName === "lastName" || fieldName === "nif") && this.props.newDoctor.doctor_id == -1 || fieldName === "description" ||
            fieldName === "services" || fieldName === "startedWorking" || fieldName === "education"
        ) {
            if (value == undefined || value.length === 0) {
                console.log(fieldName, true);
                tempFieldsState[fieldName + 'Wrong'] = true;
                //this.setState({
                //    [fieldName + 'Wrong']: true
                //})
            }
            else {
                console.log(fieldName, false);
                tempFieldsState[fieldName + 'Wrong'] = false;
                //this.setState({
                //    [fieldName + 'Wrong']: false
                //})
            }
        }
        else if (fieldName === 'price') {
            var pattern = /^\d+(.\d{1,2})?$/;
            if (!/^(\d{1,3})?(,?\d{3})*(\.\d{2})?$/.test(value) || value.toString().length === 0) {
                tempFieldsState[fieldName + 'Wrong'] = true;
                //this.setState({
                //    [fieldName + 'Wrong']: true
                //})
            }
            else {
                tempFieldsState[fieldName + 'Wrong'] = false;
                //this.setState({
                //    [fieldName + 'Wrong']: false
                //})
            }
        }
        if (this.props.newDoctor.doctorprofile_id == undefined) {
            this.props.dispatch(setWrongFieldsInNewDoctor(tempFieldsState));
        }
        else {
            this.props.dispatch(setWrongFieldsInEditDoctor(tempFieldsState));
        }
    },

    getSearchResults (input, callback) {
        var result = {
            complete: false
        };
        if (typeof(input) === 'string' && input.replace(/^\s+|\s+$/g, '').length != 0) {
            input = input.toLowerCase();
            $.ajax({
                url: "/api/findDoctorByName?input=" + input,
                dataType: 'json',
                cache: false,
                success: function (data) {
                    result.options = data;
                    this.setState({resultOfNameSearch: result});
                    callback(null, result);
                }.bind(this),
                error: function (xhr, status, err) {
                    callback(err);
                }.bind(this)
            });
        }
        result.options = [];
        callback(null, result);
    },

    storeChosenDoctorName: function () {
        if (this.props.newDoctor.doctor_id > -1) {
            var name = this.findNameById(this.props.newDoctor.doctor_id);
        }
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempNewDoctor.name == undefined || tempNewDoctor == '' ? tempNewDoctor.name = name : {};
        this.props.dispatch(setNewDoctor(tempNewDoctor));
        this.props.dispatch(setAddDoctor(false));
    },

    findNameById(id) {
        var options = this.state.resultOfNameSearch.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].value == id) {
                return options[i].label
            }
        }
    },

    findImageById(id) {
        var options = this.state.resultOfNameSearch.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].value == id) {
                return options[i].image
            }
        }
    },

    handleAddClick: function () {
        if (this.props.addDoctor) {
            this.storeChosenDoctorName();
            this.props.dispatch(setAddDoctor(false))
        }
        else {
            this.props.dispatch(setAddDoctor(true))
        }

    },

    render: function () {
        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };
        var isEditModule = false;
        return (
            this.props.addDoctor ?
                <div>
                    <MyDoctorAddShared handleShowClick={this.handleAddClick}
                                       data={this.props.newDoctor} {...this.props}
                                       saveButtonName="Adicionar" hideFormSign="Hide form" isEditModule={isEditModule}
                                       wrongFieldsInEditDoctor={this.props.wrongFieldsInEditDoctor}
                                       wrongFieldsInNewDoctor={this.props.wrongFieldsInNewDoctor}
                                       myDoctors={this.props.myDoctors}
                                       optionsDoctors={this.props.optionsDoctors}>
                        <div className="medicos-form__item">
                            <label>Find nome or NIF</label>
                            <Select
                                asyncOptions={this.getSearchResults}
                                value={this.props.newDoctor.doctor_id > -1? this.props.newDoctor.name:""}
                                noResultsText="No result found"
                                clearAllText="Clear value"
                                searchingText="searching text"
                                searchPromptText="start typing to search"
                                placeholder="start typing"
                                onChange={this.onChangeNewDoctorId}
                                cacheAsyncResults={true}/>
                        </div>

                        <div className="medicos-form__item">
                            <label>OR</label>
                        </div>
                        <div className="medicos-form__item">
                            <label
                                style={this.props.newDoctor.doctor_id > -1?{}:this.props.newDoctor.firstName.length>0?{}:redText}
                                >enter
                                new first name</label>
                            <input type="text" value={this.props.newDoctor.firstName}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'firstName')}/>
                        </div>
                        <div className="medicos-form__item">
                            <label
                                style={this.props.newDoctor.doctor_id > -1?{}:this.props.newDoctor.lastName.length>0?{}:redText}>enter
                                new last name</label>
                            <input type="text" value={this.props.newDoctor.lastName}
                                   placeholder="Enter new last name"
                                   onChange={this.addFieldToNewDoctor.bind(this, 'lastName')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.newDoctor.doctor_id > -1?{}:this.props.newDoctor.nif.length>0?{}:redText}>enter
                                new NIF</label>
                            <input type="text" value={this.props.newDoctor.nif}
                                   placeholder="Enter new NIF"
                                   onChange={this.addFieldToNewDoctor.bind(this, 'nif')}/>
                        </div>


                    </MyDoctorAddShared></div> :
                <MyDoctorAddNewHidden handleAddClick={this.handleAddClick} {...this.props}/>
        );
    }
});

module.exports = MyDoctorAddNew;