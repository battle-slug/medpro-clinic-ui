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

var MyDoctorEditSharedComponent = React.createClass({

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
        console.log("updateSpecValue, this.props.data.specialities: ", this.props.data.specialities);
        if (tempValue === 'all' || this.valueExists(this.props.data.specialities, tempValue)) {
            this.setState(this.state);
        } else {
            var specName = this.getSpecName(tempValue);
            var newSpec = {speciality_id: tempValue, specName: specName};
            if (this.props.data.doctorprofile_id == undefined) {
                var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
            }
            else {
                var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
            }
            tempNewDoctor.specialities.push(newSpec);
            this.props.data.doctorprofile_id == undefined ? this.props.dispatch(setNewDoctor(tempNewDoctor)) : this.props.dispatch(setDoctorEdit(tempNewDoctor));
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
        var toDelete = (JSON.parse(JSON.stringify(this.props.data.specialities)));
        var selectedSpecs = this.deleteFromSpecsArrayById(toDelete, id);
        selectedSpecs.length == 0 ? this.setState({selectedSpecsEmpty: true}) : this.setState({selectedSpecsEmpty: false});
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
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
            return (<div className="chosen-specs__item" key={spec.speciality_id}>
                <span>{spec.specName}</span><span className="Select-clear-zone"
                                                  onClick={deleteSelectedSpec.bind(null, spec.speciality_id)}></span>
            </div>);
        });
        return <div className="chosen-specs">{specNodes}</div>;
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

        if (fieldName === 'kids' || fieldName === 'home' || fieldName === 'stateName') {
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


    handleSaveButtonClick: function () {
        var tokenValue = $("meta[name='_csrf']").attr("content");
        console.log("handleSaveButtonClick ", JSON.stringify(this.props.data));
        $.ajax({
            url: "/api/saveDoctor",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify(this.props.data),
            cache: false,
            success: function (data) {

            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },


    render: function () {
        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };
        console.log("render, this.props.data: ", this.props.data);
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
                                <input type="checkbox" id={"check1"+this.props.data.doctorprofile_id}
                                       name="medicos-form-checkbox"
                                       defaultChecked={this.props.data.home}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'home')}/>
                                <label htmlFor={"check1"+this.props.data.doctorprofile_id}>Atendimento ao
                                    domicilio</label>
                            </div>

                            <div className="medicos-form__item medicos-form-options__item">
                                <input type="checkbox" id={"check2"+this.props.data.doctorprofile_id}
                                       name="medicos-form-checkbox"
                                       сhecked={this.props.data.kids}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'kids')}/>
                                <label htmlFor={"check2"+this.props.data.doctorprofile_id}>Medico para as
                                    crianças</label>
                            </div>

                            <div className="medicos-form__item medicos-form-options__item">
                                <input type="checkbox" id={"check3"+this.props.data.doctorprofile_id}
                                       name="medicos-form-checkbox"
                                       сhecked={this.props.data.stateName ==='ACTIVE'}
                                       onChange={this.addFieldToNewDoctor.bind(this, 'stateName')}/>
                                <label htmlFor={"check3"+this.props.data.doctorprofile_id}>Mostrar na perquisa</label>

                            </div>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.specialities === undefined ||  this.props.data.specialities === null || this.props.data.specialities.length == 0?redText:{}}>Especialidade</label>
                            <Select ref="stateSelect"
                                    value={undefined}
                                    options={this.props.optionsSpec}
                                    onChange={this.updateSpecValue}
                                    searchable={this.state.searchable}
                                    placeholder="enter speciality"/>

                            {this.props.data.specialities === undefined || this.props.data.specialities === null || this.props.data.specialities.length === 0 ?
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
                            value={this.props.data.description}
                            onChange={this.addFieldToNewDoctor.bind(this, 'description')}></textarea>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.startedWorking.toString().length>0?{}:redText}>Esperiência</label>
                            <input type="text"
                                   value={this.props.data.startedWorking}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'startedWorking')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.services.length > 0?{}:redText}>Servicos</label>
                            <input type="text"
                                   value={this.props.data.services}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'services')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.education.length > 0?{}:redText}>Formação</label>
                            <input type="text"
                                   value={this.props.data.education}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'education')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label>Cursos</label>
                            <input type="text"
                                   value={this.props.data.courses}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'courses')}/>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.price.toString().length > 0?{}:redText}>Preço</label>
                            <input type="text"
                                   value={this.props.data.price}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'price')}/>
                        </div>

                    </div>

                    <Horario {...this.props}/>

                    <div
                        className="btn medicos-form__btn medicos-form__btn--schedule-open">
                        <button onClick={this.handleSaveButtonClick}>{this.props.saveButtonName}</button>
                    </div>
                </form>
            </div>
        );
    }
});

module.exports
    =
    MyDoctorEditSharedComponent;