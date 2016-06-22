/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
var moment = require('moment');
var Datetime = require('react-datetime');
import Horario from './horario.js'
import {setServices,setSelectedSpecs,setDescription,setStartedWorking,setPrice, setAddDoctor, setNewDoctor, setDoctorEdit, setWrongFieldsInEditDoctor, setWrongFieldsInNewDoctor, setDocOptionsCreator, setMyDocsCreator} from './actions.js'

var ImageName = React.createClass({
    render: function () {
        return (<span className="upload-image__file-name"><i className="fa fa-picture-o"
                                                             aria-hidden="true"></i>{this.props.logoName}</span>)
    }

});

var MyDoctorEditSharedComponent = React.createClass({


    getInitialState: function () {
        return ({
            searchable: true,
            selectSpecValue: undefined,
            multi: true,
            selectedSpecs: [],
            insCompList: [],
            selectedIns: [],
            priceWrong: true,
            firstNameWrong: true,
            lastNameWrong: true,
            nifWrong: true,
            saveMessages: []
        })
    },


    updateSpecValue: function (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.props.data.specialities, tempValue)) {
            this.setState(this.state);
        } else {
            var specName = this.getSpecName(tempValue);
            var newSpec = {speciality_id: tempValue, specName: specName};
            if (this.props.data.doctorprofile_id == undefined) {
                var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
                var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
            }
            else {
                var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
                var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
            }
            tempFieldsState.specialitiesWrong = false;
            tempNewDoctor.specialities.push(newSpec);
            if (this.props.data.doctorprofile_id == undefined) {
                this.props.dispatch(setWrongFieldsInNewDoctor(tempFieldsState));
                this.props.dispatch(setNewDoctor(tempNewDoctor))
            }
            else {
                this.props.dispatch(setWrongFieldsInEditDoctor(tempFieldsState));
                this.props.dispatch(setDoctorEdit(tempNewDoctor))
            }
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
        if (selectedSpecs.length === 0) {
            if (this.props.data.doctorprofile_id == undefined) {
                var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
            }
            else {
                var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
            }
            tempFieldsState.specialitiesWrong = true;
            if (this.props.data.doctorprofile_id == undefined) {
                this.props.dispatch(setWrongFieldsInNewDoctor(tempFieldsState));
            }
            else {
                this.props.dispatch(setWrongFieldsInEditDoctor(tempFieldsState));
            }

        }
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
        console.log(fieldName, event.target.value);
        if (fieldName === 'kids' || fieldName === 'home') {
            var value = event.target.checked;
        }
        else if (fieldName === 'stateName') {
            var value;
            event.target.checked ? value = 'ACTIVE' : 'inactive'
        }
        else {
            console.log("else", fieldName, event.target.value);
            var value = event.target.value;
            this.checkValue(fieldName, event.target.value.trim());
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

    checkValue: function (fieldName, value) {
        if (this.props.data.doctorprofile_id == undefined) {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
        }
        else {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
        }
        if ((fieldName === "firstName" || fieldName === "lastName" ) && this.props.data.doctor_id == -1 || fieldName === "description" ||
            fieldName === "services" || fieldName === "startedWorking" || fieldName === "education"
        ) {
            if (value == undefined || value.length === 0) {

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
        else if (fieldName === 'price') {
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
        if (this.props.data.doctorprofile_id == undefined) {
            this.props.dispatch(setWrongFieldsInNewDoctor(tempFieldsState));
        }
        else {
            this.props.dispatch(setWrongFieldsInEditDoctor(tempFieldsState));
        }
    },

    updateMyDoctorsAfterSavingNew(data) {
        var tempMyDoctor = (JSON.parse(JSON.stringify(this.props.myDoctors)));
        tempMyDoctor.push(data);
        this.props.dispatch(setMyDocsCreator(tempMyDoctor));

        var tempDocOptions = (JSON.parse(JSON.stringify(this.props.optionsDoctors)));
        tempDocOptions.push({
            value: data.doctor_id,
            label: data.firstName + ' ' + data.lastName
        });
        this.props.dispatch(setWrongFieldsInNewDoctor({
            firstNameWrong: true,
            lastNameWrong: true,
            nifWrong: true,
            priceWrong: true,
            descriptionWrong: true,
            startedWorkingWrong: true,
            servicesWrong: true,
            educationWrong: true
        }));
        this.props.dispatch(setDocOptionsCreator(tempDocOptions));
        this.props.dispatch(setNewDoctor({
            "firstName": "",
            "lastName": "",
            "doctorprofile_id": null,
            "startedWorking": "",
            "image": null,
            "rating": null,
            "services": "",
            "courses": "",
            "nif": "",
            "reviewsNumber": null,
            "description": "",
            "education": "",
            "kids": false,
            "home": false,
            "price": "",
            "specialitiesInString": "",
            "reviews": [],
            "clinic": null,
            "created": null,
            "doctorBase": null,
            "specialities": [],
            "state": null,
            "region": null,
            "schedule": {
                "schedule_id": null,
                "clinic": null,
                "doctor": null,
                "created": null,
                "startingFrom": null,
                "validity": null,
                "days": []
            },
            "clinic_id": null,
            "doctor_id": -1,
            "firstName": "",
            "lastName": "",
            "stateName": null,
            "name": "",
            "region_id": null,
            "allIntervals": []
        }));
    },

    checkBeforeSave: function () {
        if (this.props.data.doctorprofile_id == undefined) {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInNewDoctor)));
        }
        else {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInEditDoctor)));
        }
        for (var key in tempFieldsState) {
            console.log("Current key ", key, tempFieldsState[key]);
            if (tempFieldsState[key]) {
                console.log("Found wrong key", key, tempFieldsState[key]);
                return false;
            }
        }
        return true;
    },


    handleSaveButtonClick: function (event) {
        console.log("handleSaveButtonClick", event);
        event.preventDefault();
        if (!this.checkBeforeSave()) {
            var node = document.createElement("LI");
            var textnode = document.createTextNode("Error, please check entered data");
            node.appendChild(textnode);
            document.getElementById("alert-fail-messages").appendChild(node);

            var alertElement = document.getElementById("alert-fail");
            alertElement.classList.remove("invisible");
            this.setState({
                saveError: true,
                justSaved: true,
                saveMessages: ["Error, please check entered data"]
            });
            return;
        }


        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: this.props.data.doctorprofile_id == undefined ? "/api/createDoctor" : "/api/saveDoctor",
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
                el.classList.add("invisible");
                console.log(data);
                var node = document.createElement("LI");
                var textnode = document.createTextNode("New doctor saved successfully");
                node.appendChild(textnode);
                document.getElementById("alert-success-messages").appendChild(node);
                var alertElement = document.getElementById("alert-success");
                alertElement.classList.remove("invisible");
                if (this.props.data.doctorprofile_id == undefined) {
                    this.updateMyDoctorsAfterSavingNew(data);
                }
            }.bind(this),
            error: function (xhr, status, err) {
                el.classList.add("invisible");
                for (var key in err) {
                    var node = document.createElement("LI");
                    var textnode = document.createTextNode(err[key]);
                    node.appendChild(textnode);
                    document.getElementById("alert-fail-messages").appendChild(node);
                }
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
            }.bind(this)
        });
    },

    handleVacationStartChange (date) {
        console.log("Vacation start ", date.format("dd mm yyyy"))
        this.setState({
            vacationStartDate: date
        })
    },

    handleVacationEndChange (date) {
        console.log("Vacation end ", date.format("dd mm yyyy"))
        this.setState({
            vacationEndDate: date
        })
    },

    isVacationDateValid: function (current) {
        var yesterday = Datetime.moment().subtract(1, 'day');
        return current.isAfter(yesterday);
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
            <form className="doctor-form">
                <fieldset>
                    <legend className="doctor-form__title header-form">Doctor information</legend>
                    <a className="add-edit">
                        <i className="fa fa-pencil" aria-hidden="true"></i>
                        <span onClick={this.props.handleShowClick}>{this.props.hideFormSign}</span>
                    </a>


                    {this.props.children}


                    <div className="doctor-form__item doctor-form__image">
                        <label>Imagem</label>
                        <img src={'/resources/pics/' + this.props.data.image + '.png'} alt="Imagem" width="70"
                             height="70"/>

                        <div className="upload-image">
                            <input type="file" id="2" accept="image/gif, image/jpeg, image/png"
                                   onChange={this.onFileChange}/>
                            <label htmlFor="2"><i className="fa fa-pencil" aria-hidden="true"></i>Escolher
                                imagem</label>
                            {this.state.logoName === undefined ? "" : <ImageName logoName={this.state.logoName}/>}
                        </div>
                    </div>

                    <div className="doctor-form-options">

                        <div className="doctor-form__item doctor-form-options__item">
                            <input type="checkbox" id={"check1"+this.props.data.doctorprofile_id}
                                   name="doctor-form-checkbox"
                                   checked={this.props.data.home}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'home')}/>
                            <label htmlFor={"check1"+this.props.data.doctorprofile_id}>Atendimento ao
                                domicilio</label>
                        </div>

                        <div className="doctor-form__item doctor-form-options__item">
                            <input type="checkbox" id={"check2"+this.props.data.doctorprofile_id}
                                   name="doctor-form-checkbox"
                                   сhecked={this.props.data.kids}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'kids')}/>
                            <label htmlFor={"check2"+this.props.data.doctorprofile_id}>Medico para as
                                crianças</label>
                        </div>

                        <div className="doctor-form__item doctor-form-options__item">
                            <input type="checkbox" id={"check3"+this.props.data.doctorprofile_id}
                                   name="doctor-form-checkbox"
                                   checked={this.props.data.stateName ==='ACTIVE'}
                                   onChange={this.addFieldToNewDoctor.bind(this, 'stateName')}/>
                            <label htmlFor={"check3"+this.props.data.doctorprofile_id}>Mostrar na perquisa</label>

                        </div>
                    </div>

                    <div className="doctor-form__item">
                        <label
                            style={this.props.data.specialities === undefined ||  this.props.data.specialities === null || this.props.data.specialities.length == 0?redText:{}}>Especialidade</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsSpec}
                                onChange={this.updateSpecValue}
                                searchable={this.state.searchable}
                                placeholder="enter speciality"

                            />

                        {this.props.data.specialities === undefined || this.props.data.specialities === null || this.props.data.specialities.length === 0 ?
                            <div className="comment" style={redText}>No
                                specialities
                                chosen</div> : this.renderSelectedSpecs(this.props.data.specialities)}

                    </div>

                    <div className="doctor-form__item">
                        <label
                            style={this.props.data.description.length > 0?{}:redText}>Informação</label>
                        <textarea
                            value={this.props.data.description}
                            onChange={this.addFieldToNewDoctor.bind(this, 'description')}></textarea>
                    </div>

                    <div className="doctor-form__item">
                        <label
                            style={this.props.data.startedWorking.toString().length>0?{}:redText}>Esperiência</label>
                        <input type="text"
                               value={this.props.data.startedWorking}
                               onChange={this.addFieldToNewDoctor.bind(this, 'startedWorking')}/>
                    </div>

                    <div className="doctor-form__item">
                        <label style={this.props.data.services.length > 0?{}:redText}>Servicos</label>
                        <input type="text"
                               value={this.props.data.services}
                               onChange={this.addFieldToNewDoctor.bind(this, 'services')}/>
                    </div>

                    <div className="doctor-form__item">
                        <label style={this.props.data.education.length > 0?{}:redText}>Formação</label>
                        <input type="text"
                               value={this.props.data.education}
                               onChange={this.addFieldToNewDoctor.bind(this, 'education')}/>
                    </div>

                    <div className="doctor-form__item">
                        <label>Cursos</label>
                        <input type="text"
                               value={this.props.data.courses}
                               onChange={this.addFieldToNewDoctor.bind(this, 'courses')}/>
                    </div>

                    <div className="doctor-form__item">
                        <label
                            style={!/^(\d{1,3})?(,?\d{3})*(\.\d{2})?$/.test(this.props.data.price)||this.props.data.price.length==0?redText:{}}>Preço</label>
                        <input type="text"
                               value={this.props.data.price}
                               onChange={this.addFieldToNewDoctor.bind(this, 'price')}/>
                    </div>

                    <div className="doctor-form__item">
                        <label>Vacation</label>
                        <Datetime onChange={this.handleVacationStartChange} isValidDate={this.isVacationDateValid}
                                  timeFormat={false} value={this.state.vacationStartDate} locale="pt-pt"
                                  closeOnSelect={false}/>
                        <Datetime onChange={this.handleVacationEndChange} isValidDate={this.isVacationDateValid}
                                  timeFormat={false} value={this.state.vacationEndDate} locale="pt-pt"
                                  closeOnSelect={true}/>
                        <a>Add vacation</a>
                    </div>
                </fieldset>

                <input type="checkbox" id="show-schedule" className="show-schedule-input"/>
                <label htmlFor="show-schedule" className="show-schedule-label"></label>
                <Horario {...this.props}/>

                <button className="btn doctor-form__btn doctor-form__btn--schedule-open"
                        onClick={this.handleSaveButtonClick}>
                    <div>{this.props.saveButtonName}</div>
                </button>

            </form>
        );
    }
});

module.exports
    =
    MyDoctorEditSharedComponent;
