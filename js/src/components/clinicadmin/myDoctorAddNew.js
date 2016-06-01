/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
import MyDoctorAddShared from './MyDoctorEditSharedComponent.js'
import {setAddDoctor, setNewDoctor} from './actions.js'

var MyDoctorAddNewHidden = React.createClass({

    render: function () {
        return (
            <form className="medicos-form" onClick={this.props.handleAddClick} className="medicos-form__add-doctor">
                <div className="wrapper">
                    <div className="medicos-form__item">
                        <i className="fa fa-pencil" aria-hidden="true"></i>
                        <a>Adicionar novo
                            médico</a>
                    </div>
                </div>
            </form>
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
        } else {
            var name = this.findNameById(this.props.newDoctor.doctor_id);
            tempNewDoctor.doctor_id = value;
            tempNewDoctor.name = name;
        }
        this.props.dispatch(setNewDoctor(tempNewDoctor));
    },

    onChangeNewDoctorFirstName (event) {
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempNewDoctor.firstName = event.target.value.trim();
        this.props.dispatch(setNewDoctor(tempNewDoctor));
    },

    onChangeNewDoctorLastName (event) {
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempNewDoctor.lastName = event.target.value.trim();
        this.props.dispatch(setNewDoctor(tempNewDoctor));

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
                    this.setState({result: result});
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
        var name = this.findNameById(this.props.newDoctor.doctor_id);
        var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        tempNewDoctor.name == undefined || tempNewDoctor == '' ? tempNewDoctor.name = name : {};
        this.props.dispatch(setNewDoctor(tempNewDoctor));
        this.props.dispatch(setAddDoctor(false));
    },

    findNameById(id) {
        var options = this.state.result.options;
        for (var i = 0; i < options.length; i++) {
            if (options[i].id === id) {
                return options[i].label
            }
        }
    },

    handleAddClick: function () {
        this.props.addDoctor ? this.storeChosenDoctorName() : this.props.dispatch(setAddDoctor(true))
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
                                       saveButtonName="Adicionar" hideFormSign="Hide form" isEditModule={isEditModule}>
                        <div className="medicos-form__item">
                            <label>Find nome do médico</label>
                            <Select
                                asyncOptions={this.getSearchResults}
                                value={this.props.newDoctor.doctor_id > -1? this.props.newDoctor.name:""}
                                noResultsText="No result found"
                                clearAllText="Clear value"
                                searchingText="searching text"
                                searchPromptText="search propt text"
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
                            <input type="text" defaultValue={this.props.newDoctor.firstName}
                                   onChange={this.onChangeNewDoctorFirstName}/>
                        </div>
                        <div className="medicos-form__item">
                            <label
                                style={this.props.newDoctor.doctor_id > -1?{}:this.props.newDoctor.lastName.length>0?{}:redText}>enter
                                new last name</label>
                            <input type="text" defaultValue={this.props.newDoctor.lastName}
                                   placeholder="Enter new last name"
                                   onChange={this.onChangeNewDoctorLastName}/>
                        </div>


                    </MyDoctorAddShared></div> :
                <MyDoctorAddNewHidden handleAddClick={this.handleAddClick} {...this.props}/>
        );
    }
});

module.exports = MyDoctorAddNew;