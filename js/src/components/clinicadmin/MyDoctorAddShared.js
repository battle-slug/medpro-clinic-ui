/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
var moment = require('moment');
import Horario from './horario.js'
import {setServices,setSelectedSpecs,setDescription,setStartedWorking,setPrice, setAddDoctor, setNewDoctor, setDoctorEdit} from './actions.js'

var MyDoctorAddShared = React.createClass({

    getInitialState: function () {
        return ({
            searchable: true,
            selectSpecValue: undefined,
            multi: true,
            selectedSpecs: [],
            insCompList: [],
            selectedIns: []
        })
    },


    updateSpecValue: function (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.props.data.specialities, tempValue)) {

        } else {
            var specName = this.getSpecName(tempValue);
            var newSpec = {speciality_id: tempValue, specName: specName};
            var selectedSpecs = this.props.data.specialities;
            var tempData = this.props.data;
            selectedSpecs.push(newSpec);
            tempData.specialities = selectedSpecs;
            this.props.data.doctorprofile_id == undefined ? this.props.dispatch(setNewDoctor(tempData)) : this.props.dispatch(setDoctorEdit(tempData));
            this.setState(this.state);
        }
    },

    getSpecName: function (specId) {
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value === specId) {
                return this.props.optionsSpec[i].label;
            }
        }
    },

    deleteSelectedSpec: function (id) {
        var toDelete = this.props.data.specialities;
        var selectedSpecs = this.deleteFromSpecsArrayById(toDelete, id);
        selectedSpecs.length == 0 ? this.setState({selectedSpecsEmpty: true}) : this.setState({selectedSpecsEmpty: false});
        var tempData = this.props.data;
        tempData.specialities = selectedSpecs;
        this.props.data.doctorprofile_id == undefined ? this.props.dispatch(setNewDoctor(tempData)) : this.props.dispatch(setDoctorEdit(tempData));
    },

    deleteFromSpecsArrayById: function (array, id) {
        var i = 0;
        while (i < array.length) {
            if (array[i].speciality_id === id) {
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    valueExists (array, id) {
        for (var i = 0; i < array.length; i++) {
            if (array[i].speciality_id === id) return true
        }
        return false
    },

    renderSelectedSpecs: function (specs) {
        if (specs === undefined || specs === null) return;
        var deleteSelectedSpec = this.deleteSelectedSpec;
        var specNodes = specs.map(function (spec) {
            return (<span key={spec.speciality_id}
                          onClick={deleteSelectedSpec.bind(null, spec.speciality_id)}>{spec.specName + ' X '}</span>);
        });
        return <div className="comment">{specNodes}</div>;
    },

    onFileChange: function (e) {
        e.target.files[0].size > 200000 ? this.setState({
            logoName: "Sorry, file size should not exceed 200 kb"
        }) :
            this.setState({
                logoName: e.target.files[0].name,
                logoFile: e.target.files[0]
            })
    },

    getBase64Image: function (imgElem) {
        var canvas = document.createElement("canvas");
        canvas.width = imgElem.clientWidth;
        canvas.height = imgElem.clientHeight;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(imgElem, 0, 0);
        var dataURL = canvas.toDataURL("image/png");
        return dataURL.replace(/^data:image\/(png|jpg);base64,/, "");
    },

    addFieldToNewDoctor(fieldName, event) {

        if (fieldName === 'kids' || fieldName === 'home' || fieldName === 'state') {
            var value = event.target.checked;
        }
        else {
            var value = event.target.value.trim();
        }
        if (this.props.data.doctorprofile_id == undefined) {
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


    render: function () {
        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };
        return (
            <div>
                <form className="medicos-form" encType="multipart/form-data">
                    <div className="wrapper">
                        <div className="medicos-form__item">
                            <a onClick={this.props.handleShowClick} className="add">{this.props.hideFormSign}</a>

                        </div>


                        {this.props.children}

                        <div className="medicos-form-options">


                            <div className="medicos-form__item medicos-form-options__item">
                                <input type="checkbox" id="check1" name="medicos-form-checkbox"
                                       defaultChecked={this.props.data.home}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'home')}/>
                                <label htmlFor="check1">Atendimento ao domicilio</label>
                            </div>

                            <div className="medicos-form__item medicos-form-options__item">
                                <input type="checkbox" id="check2" name="medicos-form-checkbox"
                                       defaultChecked={this.props.data.kids}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'kids')}/>
                                <label htmlFor="check2">Medico para as crianças</label>
                            </div>

                            <div className="medicos-form__item medicos-form-options__item">
                                <input type="checkbox" id="check3" name="medicos-form-checkbox"
                                       defaultChecked={this.props.data.state ==='ACTIVE'}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'state')}/>
                                <label htmlFor="check3">Mostrar na perquisa</label>
                            </div>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.specialities != undefined && this.props.data.specialities.length > 0?{}:redText}>Especialidade</label>
                            <Select ref="stateSelect"
                                    options={this.props.optionsSpec}
                                    optionRenderer={this.renderOption}
                                    value={this.state.selectSpecValue}
                                    onChange={this.updateSpecValue}
                                    valueRenderer={this.renderSpecValue}
                                    searchable={this.state.searchable}
                                    placeholder="enter speciality"/>

                            {this.props.data.specialities != undefined && this.props.data.specialities.length === 0 ?
                                <div className="comment" style={redText}>No
                                    specialities
                                    chosen</div> : this.renderSelectedSpecs(this.props.data.specialities)}

                        </div>

                        <div className="medicos-form__item">

                            <label>Image</label>


                            <div className="upload-file">

                                <label htmlFor="files"><span>Select Image</span></label>
                                <input id="files" type="file" name="files" onChange={this.onFileChange}
                                       accept="image/gif, image/jpeg, image/png"/>

                            </div>

                            <label>{this.state.logoName}</label>

                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.description.length > 0?{}:redText}>Informação</label>
                        <textarea
                            defaultValue={this.props.data.description}
                            onChange={this.addFieldToNewDoctor.bind(this, 'description')}></textarea>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.startedWorking.toString().length>0?{}:redText}>Esperiência</label>
                            <input type="text"
                                   defaultValue={this.props.data.startedWorking}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'startedWorking')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.services.length > 0?{}:redText}>Servicos</label>
                            <input type="text"
                                   defaultValue={this.props.data.services}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'services')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.education.length > 0?{}:redText}>Formação</label>
                            <input type="text"
                                   defaultValue={this.props.data.education}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'education')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label>Cursos</label>
                            <input type="text"
                                   defaultValue={this.props.data.courses}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'courses')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.price.toString().length > 0?{}:redText}>Preço</label>
                            <input type="text"
                                   defaultValue={this.props.data.price}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'price')}/>
                        </div>

                    </div>

                    <Horario {...this.props}/>

                    <div
                        className="btn medicos-form__btn medicos-form__btn--schedule-open">
                        <button>{this.props.saveButtonName}</button>
                    </div>
                </form>
            </div>
        );
    }
});

module.exports
    =
    MyDoctorAddShared;