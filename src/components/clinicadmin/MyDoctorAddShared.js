/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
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


    onChangeDescription: function (event) {
        this.addFieldToNewDoctor('description', event);
    },

    onChangeServices: function (event) {
        this.addFieldToNewDoctor('services', event);
    },

    onChangeCourses: function (event) {
        this.addFieldToNewDoctor('courses', event);
    },

    onChangeEducation: function (event) {
        this.addFieldToNewDoctor('education', event);
    },

    onChangeStartedWorking: function (event) {
        this.addFieldToNewDoctor('startedWorking', event);
    },

    onChangePrice: function (event) {
        this.addFieldToNewDoctor('price', event);
    },

    onChangeKids: function (event) {
        console.log("changekids event: ", event);
        this.addFieldToNewDoctor('kids', event);
    },

    onChangeHome: function (event) {
        this.addFieldToNewDoctor('home', event);
    },

    onChangeState: function (event) {
        this.addFieldToNewDoctor('state', event);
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

                        <div className="checks">
                            <input type="checkbox" id="home" type="checkbox" defaultChecked={this.props.data.home}
                                   onChange={this.onChangeHome}
                                /><label htmlFor="home">Atendimento ao
                            domicílio</label>
                        </div>

                        <div className="checks">
                            <input type="checkbox" id="kids" type="checkbox" defaultChecked={this.props.data.kids}
                                   onChange={this.onChangeKids}
                                /><label htmlFor="kids">Para crianças</label>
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
                            <label style={this.props.data.description.length > 0?{}:redText}>Informação</label>
                        <textarea
                            defaultValue={this.props.data.description}
                            onChange={this.onChangeDescription}></textarea>
                        </div>

                        <div className="medicos-form__item">
                            <label
                                style={this.props.data.startedWorking.toString().length>0?{}:redText}>Esperiência</label>
                            <input type="text"
                                   defaultValue={this.props.data.startedWorking}
                                   onChange={this.onChangeStartedWorking}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.services.length > 0?{}:redText}>Servicos</label>
                            <input type="text"
                                   defaultValue={this.props.data.services} onChange={this.onChangeServices}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.education.length > 0?{}:redText}>Formação</label>
                            <input type="text"
                                   defaultValue={this.props.data.education} onChange={this.onChangeEducation}/>
                        </div>

                        <div className="medicos-form__item">
                            <label>Cursos</label>
                            <input type="text"
                                   defaultValue={this.props.data.courses} onChange={this.onChangeCourses}/>
                        </div>

                        <div className="medicos-form__item">
                            <label style={this.props.data.price.toString().length > 0?{}:redText}>Preço</label>
                            <input type="text"
                                   defaultValue={this.props.data.price} onChange={this.onChangePrice}/>
                        </div>


                        <div className="checks">
                            <input type="checkbox" id="show" type="checkbox"
                                   defaultChecked={this.props.data.state ==='ACTIVE'} onChange={this.onChangeState}
                                /><label htmlFor="show">Show in search results</label>
                        </div>
                    </div>

                    <div>
                        <div className="schedule">
                            <div className="schedule-info">
                                <div className="schedule-info__title">Hórario</div>
                                <div className="schedule-info__text">Hoje está quinta-feira 05 de maio 2016. Esta semama é
                                    SEMANA IMPAR
                                </div>
                            </div>

                            <div className="schedule-block schedule-block-left">
                                <div className="schedule-block__title"><span>Semana par</span><i
                                    className="fa fa-question-circle"
                                    aria-hidden="true"></i></div>

                                <div className="schedule-block-labels">
                                    <div className="schedule-block-day__title"></div>
                                    <div className="schedule-block__item">
                                        <div>Inicio</div>
                                    </div>
                                    <div className="schedule-block__item">
                                        <div>Fim</div>
                                    </div>
                                    <div className="schedule-block__item schedule-block__item-interval">
                                        <div>Intervalo</div>
                                    </div>
                                    <div className="schedule-block__item">
                                        <div>Inicio do intervalo</div>
                                    </div>
                                    <div className="schedule-block__item">
                                        <div>Fim do intervalo</div>
                                    </div>
                                    <div className="schedule-block__btn"></div>
                                </div>

                                <div className="schedule-block-day">
                                    <label className="schedule-block-day__title" for="seg-inicio-left">Seg</label>

                                    <div className="schedule-block__item">
                                        <input type="text" name="inicio" id="seg-inicio-left"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="fim" id="seg-fim-left"/>
                                    </div>

                                    <div className="schedule-block__item schedule-block__item-interval">
                                        <input type="text" name="interval" id="seg-interval-left"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="inicio-interval"
                                               id="seg-inicio-interval-left"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="fim" id="seg-fim-interval-left"/>
                                    </div>
                                    <a href="" className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div className="schedule-block-time">
                                    <div className="schedule-block-day__title"></div>
                                    <div className="schedule-block__item">8.00</div>
                                    <div className="schedule-block__item">18.30</div>
                                    <div className="schedule-block__item schedule-block__item-interval">
                                        30 min
                                    </div>
                                    <div className="schedule-block__item">10.00</div>
                                    <div className="schedule-block__item">10.30</div>
                                    <a href="" className="schedule-block__btn"><i className="fa fa-trash"
                                                                              aria-hidden="true"></i></a>
                                </div>

                                <div className="schedule-block-time">
                                    <div className="schedule-block-day__title"></div>
                                    <div className="schedule-block__item">8.00</div>
                                    <div className="schedule-block__item">18.30</div>
                                    <div className="schedule-block__item schedule-block__item-interval">
                                        60 min
                                    </div>
                                    <div className="schedule-block__item">13.00</div>
                                    <div className="schedule-block__item">14.00</div>
                                    <a href="" className="schedule-block__btn"><i className="fa fa-trash"
                                                                              aria-hidden="true"></i></a>
                                </div>

                                <div className="schedule-block-time schedule-block-time--no-border">
                                    <div className="schedule-block-day__title"></div>
                                    <div className="schedule-block__item">8.00</div>
                                    <div className="schedule-block__item">18.30</div>
                                    <div className="schedule-block__item schedule-block__item-interval">
                                        60 min
                                    </div>
                                    <div className="schedule-block__item">13.00</div>
                                    <div className="schedule-block__item">14.00</div>
                                    <a href="" className="schedule-block__btn"><i className="fa fa-trash"
                                                                              aria-hidden="true"></i></a>
                                </div>

                                <div className="schedule-block-day">
                                    <div className="schedule-block-day__title">Ter</div>
                                    <div className="schedule-block__item">
                                        <input type="text" name="inicio"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input type="text" name="interval"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="inicio-interval"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="fim"/>
                                    </div>
                                    <a href="" className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div className="schedule-block-day">
                                    <div className="schedule-block-day__title">Qua
                                    </div>
                                    <div className="schedule-block__item">
                                        <input type="text" name="inicio"/>
                                    </div>

                                    <div className="schedule-block__item">
                                        <input type="text" name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input type="text"
                                               name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input type="text"
                                               name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input type="text"
                                               name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Qui
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input type="text"
                                               name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Sex
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Sab
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>
                            </div>

                            <div
                                className="schedule-block schedule-block-right">
                                <div
                                    className="schedule-block__title">
                                    <span>Semana par</span><i
                                    className="fa fa-question-circle"
                                    aria-hidden="true"></i>
                                </div>
                                <div
                                    className="schedule-block-labels">
                                    <div
                                        className="schedule-block-day__title"></div>
                                    <div
                                        className="schedule-block__item">
                                        <div>
                                            Inicio
                                        </div>
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <div>
                                            Fim
                                        </div>
                                    </div>
                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <div>
                                            Intervalo
                                        </div>
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <div>
                                            Inicio
                                            do
                                            intervalo
                                        </div>
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <div>
                                            Fim
                                            do
                                            intervalo
                                        </div>
                                    </div>
                                    <div
                                        className="schedule-block__btn"></div>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Seg
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"
                                            id="seg-inicio-right"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"
                                            id="seg-fim-right"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"
                                            id="seg-interval-right"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"
                                            id="seg-inicio-interval-right"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"
                                            id="seg-fim-interval-right"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__item schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-time">
                                    <div
                                        className="schedule-block-day__title"></div>
                                    <div
                                        className="schedule-block__item">
                                        8.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        18.30
                                    </div>
                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        30
                                        min
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        10.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        10.30
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn"><i
                                        className="fa fa-trash"
                                        aria-hidden="true"></i></a>
                                </div>

                                <div
                                    className="schedule-block-time">
                                    <div
                                        className="schedule-block-day__title"></div>
                                    <div
                                        className="schedule-block__item">
                                        8.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        18.30
                                    </div>
                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        60
                                        min
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        13.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        14.00
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn"><i
                                        className="fa fa-trash"
                                        aria-hidden="true"></i></a>
                                </div>

                                <div
                                    className="schedule-block-time schedule-block-time--no-border">
                                    <div
                                        className="schedule-block-day__title"></div>
                                    <div
                                        className="schedule-block__item">
                                        8.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        18.30
                                    </div>
                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        30
                                        min
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        16.00
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        16.30
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn"><i
                                        className="fa fa-trash"
                                        aria-hidden="true"></i></a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Ter
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Qua
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Qui
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Sex
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>

                                <div
                                    className="schedule-block-day">
                                    <div
                                        className="schedule-block-day__title">
                                        Sab
                                    </div>
                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>

                                    <div
                                        className="schedule-block__item schedule-block__item-interval">
                                        <input
                                            type="text"
                                            name="interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="inicio-interval"/>
                                    </div>

                                    <div
                                        className="schedule-block__item">
                                        <input
                                            type="text"
                                            name="fim"/>
                                    </div>
                                    <a href=""
                                       className="schedule-block__btn">Adicionar</a>
                                </div>
                            </div>

                            <div
                                className="calendar"></div>
                        </div>
                    </div>

                    <div
                        className="center">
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