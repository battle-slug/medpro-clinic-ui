var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
var moment = require('moment');
require('moment/locale/pt');
import Calendar from './calendarAppointments.js'
import{setValueToState, renderOption, renderValue} from './utils.js'
import {EMPTY_SCHEDULE} from './constants.js'
import {setEditAppointment, setNewAppointment, setAppointments} from './actions.js'
import {removeBusyFromChosenDate} from './utils.js'

var AppointmentEditSharedComponent = React.createClass({

    getInitialState: function () {
        console.log('getInitialState', this.props);
        return {
            wrongFields: {
                //doctorProfileId: this.props.data.doctorProfileId ? false : true,
                //'patient.name': true,
                //'patient.address': true,
                //'patient.insuranceNumber': true,
                //'patient.birthDate': true,
                //'patient.phone': true,
                //'patient.email': true,
                //'time': true
            },
            //month: moment(),
            //selectedDate: moment().startOf("day"),
            //hours: [],
            schedule: this.props.schedule,
            month: this.props.month == undefined ? moment() : this.props.month,
            selectedDate: this.props.selectedDate == undefined ? moment().startOf("day") : this.props.selectedDate,
            hours: this.props.hours == undefined ? [] : this.props.hours,
            selectedTime: this.props.selectedTime
        }
    },

    componentWillReceiveProps: function (nextProps) {
        if (this.props.data.doctorProfileId != nextProps.data.doctorProfileId && nextProps.data.doctorProfileId != undefined && nextProps.data.doctorProfileId != '' && nextProps.data.doctorProfileId > -1) {

            this.getCalendarData(nextProps.data.doctorProfileId, this.state.month.month(), this.state.month.year());
        }
    },

    previousMonth: function () {
        var month = this.state.month.add(-1, "M");
        this.getCalendarData(this.props.data.doctorProfileId, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    nextMonth: function () {
        var month = this.state.month.add(1, "M");
        this.getCalendarData(this.props.data.doctorProfileId, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    selectDate: function (day) {
        this.setState({month: day.date, selectedDate: day.date, hours: day.hours});
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = null;
        tempData.endTime = null;
        this.props.data.id === undefined || this.props.data.id === null ? this.props.dispatch(setNewAppointment(tempData)) : this.props.dispatch(setEditAppointment(tempData));
    },

    selectTime: function (hour) {
        var startDate = moment(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.start + '+0000', "YYYY-MM-DD-HH:mm Z");

        var endDate = moment(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.end + '+0000', "YYYY-MM-DD-HH:mm Z");

        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = startDate.toDate();
        tempData.endTime = endDate.toDate();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempWrongFields.time = false;
        this.props.data.id === undefined || this.props.data.id === null ? this.props.dispatch(setNewAppointment(tempData)) : this.props.dispatch(setEditAppointment(tempData));
        this.setState({selectedTime: hour.start, wrongFields: tempWrongFields})
    },


    getCalendarData: function (doctorProfileId, monthNumber, yearNumber) {
        $.ajax({
            url: "/api/getSchedule?doctorProfileId=" + doctorProfileId + "&month=" + monthNumber + "&year=" + yearNumber,
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
                //tempWrongFields.time = true;
                this.setState({
                    schedule: data,
                    hours: this.state.selectedDate == undefined ? [] : data[this.state.selectedDate.date() - 1].spans,
                    wrongFields: tempWrongFields,
                    //selectedTime: undefined
                });

                //var tempData = JSON.parse(JSON.stringify(this.props.data));
                //tempData.startTime = undefined;
                //tempData.endTime = undefined;
                //this.props.data.id === undefined || this.props.data.id === null ? this.props.dispatch(setNewAppointment(tempData)) : this.props.dispatch(setEditAppointment(tempData));


            }.bind(this),
            error: function (xhr, status, err) {
                var node = document.createElement("LI");
                var textnode = document.createTextNode("Error getting schedule");
                node.appendChild(textnode);
                document.getElementById("alert-fail-messages").appendChild(node);
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
                console.error(this.props.url, status, err.toString());
                this.setState({schedule: EMPTY_SCHEDULE, hours: [], selectedTime: undefined, selectedDate: undefined});
            }.bind(this)
        });
    },

    onChangeSelect (fieldName, value) {
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempData[fieldName] = value;
        tempWrongFields[fieldName] = value === '' || value == undefined;
        tempWrongFields.time = fieldName === 'doctorProfileId' && value === '' ? true : tempWrongFields.time;
        fieldName === 'doctorProfileId' ? this.setState({
            wrongFields: tempWrongFields,
            //selectedDate: moment().startOf("day"),
            schedule: EMPTY_SCHEDULE,
            hours: []
        }) : this.setState({
            wrongFields: tempWrongFields
        });
        switch (this.props.data.id) {
            case undefined || null:

                this.props.dispatch(setNewAppointment(tempData));
                break;
            default:

                this.props.dispatch(setEditAppointment(tempData));
                break;
        }
    },

    dispatchFields: function (fieldName, wrong, value) {
        console.log('dispatchFields', this.props.data.id, fieldName, wrong, value);
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempFields = JSON.parse(JSON.stringify(this.props.data));
        var fieldNames = fieldName.split('.');

        if (fieldNames.length > 1) {
            tempFields[fieldNames[0]][fieldNames[1]] = value;
        } else {

            tempFields[fieldName] = value;
        }
        tempWrongFields[fieldName] = wrong;
        switch (this.props.data.id) {
            case undefined || null:
                this.props.dispatch(setNewAppointment(tempFields));
                break;
            default:
                this.props.dispatch(setEditAppointment(tempFields));
                break;
        }
        this.setState({
            wrongFields: tempWrongFields
        })
    },


    addFieldToComponentState(fieldName, rule, event) {
        console.log('addFieldToComponentState', this.props.data.id, fieldName, rule, event);
        var value = event.target.value;
        switch (rule) {

            case 'notNull':
                if (!value) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'insuranceNumber':

                if (!/^[0-9]{9,9}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'phone':

                if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'email':

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'date':
                var m = moment(value, "DD/MM/YYYY", true);
                if (!m.isValid() || m.isAfter(moment())) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'boolean':
                console.log('case boolean', this.props.data.id, fieldName, rule, value);
                switch (fieldName) {
                    case 'occuredByClinic':
                        console.log('case occuredByClinic', this.props.data.id, fieldName, rule, value);
                        this.dispatchFields('occuredByClinic', false, true);
                        break;
                    case 'notOccuredByClinic':
                        this.dispatchFields('occuredByClinic', false, false);
                        break;
                    case 'firstConsultation':
                        this.dispatchFields('firstConsultation', false, true);
                        break;
                    case 'notFirstConsultation':
                        this.dispatchFields('firstConsultation', false, false);
                        break;
                }
                break;

            default:
                this.dispatchFields(fieldName, false, value);
                break;
        }
    },


    checkBeforeSave: function () {

        var tempFieldsState = (JSON.parse(JSON.stringify(this.state.wrongFields)));

        for (var key in tempFieldsState) {

            if (tempFieldsState[key]) {

                return false;
            }
        }


        return true;
    },

    /*

     */
    addBirthDateOnSave: function (data) {
        var m = moment(data.patient.birthDate, "DD/MM/YYYY", true).toDate();

        data.patient.birthDate = m;

        return data
    },

    handleSaveButtonClick: function (event) {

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
            url: "/api/schedule_appointment",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify(this.addBirthDateOnSave(JSON.parse(JSON.stringify(this.props.data)))),
            cache: false,
            success: function (data) {
                el.classList.add("invisible");
                console.log(data);
                var node = document.createElement("LI");
                var textnode = document.createTextNode("New appointment saved successfully");
                node.appendChild(textnode);
                document.getElementById("alert-success-messages").appendChild(node);
                var alertElement = document.getElementById("alert-success");
                alertElement.classList.remove("invisible");
                this.updateAllAfterSaving(data);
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

    updateAllAfterSaving: function (data) {
        var tempAppointments = (JSON.parse(JSON.stringify(this.props.appointments)));
        tempAppointments.unshift(data);
        this.props.dispatch(setAppointments(tempAppointments));

        this.setState({
            wrongFields: {
                //doctorProfileId: true,
                //'patient.name': true,
                //'patient.address': true,
                //'patient.insuranceNumber': true,
                //'patient.birthDate': true,
                //'patient.phone': true,
                //'patient.email': true,
                //'time': true
            },
            month: moment(),
            selectedDate: moment().startOf("day"),
            schedule: EMPTY_SCHEDULE,
            hours: []
        });

        this.props.dispatch(setNewAppointment({
            "id": null,
            "startTime": null,
            "endTime": null,
            "comments": null,
            "confirmed": null,
            "cancelTime": null,
            "cancelledByPatient": null,
            "occuredByClinic": null,
            "doctorProfileId": null,
            "patient": {id: null}
        }));
    },


    render: function () {
        //console.log("This wrong fields: ", this.state.wrongFields);
        //console.log("This props fields: ", this.props);
        return (

            <form className="appointment-form">
                <a className="cancel" onClick={this.props.handleAddClick}>
                    <i className="fa fa-plus" aria-hidden="true"></i>
                    <span>{this.props.data.id === this.props.editAppointmentFlag ? 'Discard changes and hide the form' : 'Hide novo marcação'}</span>
                </a>
                <fieldset>
                    <legend className="appointment-form__title header-form"><span>Identificação</span>&nbsp;<span
                        className="header-form--lower">pessoal e contactos</span>
                    </legend>
                    <div className="appointment-form-container">
                        <div className="appointment-form-block appointment-form-block-left">

                            <div
                                className={this.state.wrongFields['patient.name']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="1">Nome completo<sup>*</sup></label>
                                <input type="text" id="1" value={this.props.data.patient.name}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.name', 'notNull')}/>
                            </div>

                            <div
                                className={this.state.wrongFields['patient.address']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="2">Morada<sup>*</sup></label>
                                <input type="text" id="2" value={this.props.data.patient.address}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.address', 'notNull')}/>
                            </div>

                            <div
                                className={this.state.wrongFields['patient.insuranceNumber']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="3">Numero utente
                                    <br/>de saúde<sup>*</sup></label>
                                <input type="text" id="3" value={this.props.data.patient.insuranceNumber}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.insuranceNumber', 'insuranceNumber')}/>
                            </div>
                        </div>

                        <div className="appointment-form-block appointment-form-block-right">
                            <div
                                className={this.state.wrongFields['patient.birthDate']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="4">Data nascimento<sup>*</sup></label>

                                <input type="text" id="4" value={this.props.data.patient.birthDate}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.birthDate', 'date')}/>
                            </div>

                            <div
                                className={this.state.wrongFields['patient.phone']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="5">Contacto telefónico<sup>*</sup></label>
                                <input type="text" id="5" value={this.props.data.patient.phone}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.phone', 'phone')}/>
                            </div>
                            <div
                                className={this.state.wrongFields['patient.email']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label htmlFor="6">Email<sup>*</sup></label>
                                <input type="text" id="6" value={this.props.data.patient.email}
                                       onChange={this.addFieldToComponentState.bind(null, 'patient.email', 'email')}/>
                            </div>
                        </div>
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="appointment-form__title header-form"><span>Pedido de marcação</span>&nbsp;<span
                        className="header-form--lower">(consulta, exame)</span></legend>
                    <div className="appointment-form-container">
                        <div className="appointment-form-block appointment-form-block-left">
                            <div className="appointment-form-options">
                                <div className="appointment-form__item">
                                    <input type="radio" id={'radio4'+this.props.data.id+'n1'}
                                           name="appointment-form-radio"
                                           checked={this.props.data.firstConsultation}
                                           onChange={this.addFieldToComponentState.bind(null, 'firstConsultation', 'boolean')}/>
                                    <label htmlFor={'radio4'+this.props.data.id+'n1'}>1º consulta</label>
                                </div>

                                <div className="appointment-form__item">
                                    <input type="radio" id={'radio5'+this.props.data.id+'n2'}
                                           name="appointment-form-radio"
                                           checked={!this.props.data.firstConsultation}
                                           onChange={this.addFieldToComponentState.bind(null, 'notFirstConsultation', 'boolean')}/>
                                    <label htmlFor={'radio5'+this.props.data.id+'n2'}>Subsequente</label>
                                </div>
                            </div>
                            <div
                                className={this.state.wrongFields.doctorProfileId?'appointment-form__item invalid-input':'appointment-form__item'}>
                                <label>Nome do médico<sup>*</sup></label>

                                <Select ref="stateSelect"
                                        options={this.props.optionsDoctors}
                                        optionRenderer={renderOption.bind(this)}
                                        value={this.props.data.doctorProfileId}
                                        onChange={this.onChangeSelect.bind(this, "doctorProfileId")}
                                        valueRenderer={renderValue.bind(this)}
                                        searchable={this.state.searchable}
                                        placeholder="Nome do médico"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="7">Obcervações</label>
                                <textarea id="7" value={this.props.data.comments}
                                          onChange={this.addFieldToComponentState.bind(null, 'comments', 'notNull')}></textarea>
                            </div>

                            <div className="appointment-form__item">
                                <label>Seguro subsistema<sup>*</sup></label>

                                <Select ref="stateSelect"
                                        options={this.props.optionsIns}
                                        optionRenderer={renderOption.bind(this)}
                                        value={this.props.data.insuranceCompanyId}
                                        onChange={this.onChangeSelect.bind(this, 'insuranceCompanyId')}
                                        valueRenderer={renderValue.bind(this)}
                                        searchable={this.state.searchable}
                                        placeholder="Seguro subsistema"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="9">Numero de cartão<sup>*</sup></label>
                                <input type="text" id="9"/>
                            </div>

                            <div className="appointment-form__item">
                                <label>Cliente chegou</label>

                                <div className="appointment-form-options">
                                    <div className="appointment-form__item">
                                        <input type="radio" id={'radio41'+this.props.data.id+'n1'}
                                               name="appointment-form-checkbox"
                                               checked={this.props.data.occuredByClinic}
                                               onChange={this.addFieldToComponentState.bind(null, 'occuredByClinic', 'boolean')}/>
                                        <label htmlFor={'radio41'+this.props.data.id+'n1'}>Sim</label>
                                    </div>
                                    <div className="appointment-form__item">
                                        <input type="radio" id={'radio41'+this.props.data.id+'n2'}
                                               name="appointment-form-checkbox"
                                               checked={!this.props.data.occuredByClinic}
                                               onChange={this.addFieldToComponentState.bind(null, 'notOccuredByClinic', 'boolean')}/>

                                        <label htmlFor={'radio41'+this.props.data.id+'n2'}
                                               className="negative">Não</label>
                                    </div>
                                </div>
                            </div>
                            <a className="edit edit--cancel"><i className="fa fa-trash" aria-hidden="true"></i>De-marcar
                                consulta</a>
                        </div>

                        <div className="appointment-form-block appointment-form-block-right">
                            <Calendar selectDate={this.selectDate}
                                      nextMonth={this.nextMonth}
                                      previousMonth={this.previousMonth}
                                      selectTime={this.selectTime}
                                      selectedTime={this.state.selectedTime}
                                      schedule={this.state.schedule}
                                      hours={this.state.hours}
                                      month={this.state.month}
                                      selectedDate={this.state.selectedDate}
                                      invalidInput={this.state.wrongFields.time}
                                      forEdit={true}/>
                        </div>
                    </div>
                </fieldset>

                <button className="btn appointment-form__btn" onClick={this.handleSaveButtonClick}>
                    <span>{this.props.data.id === this.props.editAppointmentFlag ? 'Alterar' : 'Marcar'}</span>
                </button>
            </form>
        );
    }
});

module.exports = AppointmentEditSharedComponent;