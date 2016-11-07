var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
var moment = require('moment');
require('moment/locale/pt');
import Calendar from './calendar.js'
import{setValueToState, renderOption, renderValue} from './utils.js'
import {EMPTY_SCHEDULE} from './constants.js'
import {setEditAppointment, setEditAppointmentTempFields, setNewAppointment, setAppointments} from './actions.js'
import {removeBusyFromChosenDate, showMessage, hideMessage} from './utils.js'

var AppointmentEditSharedComponent = React.createClass({

    componentDidMount: function () {
        console.log('componentDidMount');
        // If passed data is existing appointment, get its full details.
        if (this.props.currentAppointmentId === this.props.editAppointmentFlag) {
            this.getAppointmentDetails(this.getCalendarData);
            //document.getElementById('confirm-text').appendChild(document.createTextNode('are you'
            //    + ' sure?'));
            //document.getElementById('confirm-header').appendChild(document.createTextNode('Eliminar
            // marcação?'));
            document.getElementById('confirm-button').addEventListener("click",
                this.handleDelete.bind(this, this.props.currentAppointmentId));
        }
    },

    handleDelete: function (id) {
        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/cancelAppointment?id=" + id, dataType: 'json', headers: {
                'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
            }, type: 'DELETE', cache: false, success: function (data) {
                el.classList.add("invisible");
                hideMessage('confirm');
                this.markCancelled(id);
            }.bind(this), error: function (xhr, status, err) {
                el.classList.add("invisible");
                hideMessage('confirm');
                showMessage('fail', 'Failed to cancel the appointment', 'Try again later');
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },



    // java.util.Date is passed from the backend as timestamp, so it needs to be formatted as
    // human readable.
    addBirthDateOnFirstRender: function (data) {
        var m = moment(data.patient.birthDate).format("DD/MM/YYYY");

        data.patient.birthDate = m;

        return data
    },

    // Get appointment details by appointment id, get computed schedule for calendar rendering.
    getAppointmentDetails: function (callback) {
        console.log('getAppointmentDetails');
        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        $.ajax({
            url: "/api/getAppointmentDetails?id=" + this.props.currentAppointmentId,
            dataType: 'json', cache: false, success: function (data) {
                this.props.dispatch(setEditAppointment(this.addBirthDateOnFirstRender(data)));
                this.props.dispatch(setEditAppointmentTempFields(data));
                this.setState({
                    month: moment.utc(data.startTime),
                    selectedDate: moment.utc(data.startTime).startOf('day'),
                    selectedTime: moment.utc(data.startTime).format('HH:mm')
                });
                this.forceUpdate();
                callback(data.doctorProfileId, moment.utc(data.startTime).month(),
                    moment.utc(data.startTime).year(), true);
                var el = document.getElementById("spinner");
                el.classList.add("invisible");
            }.bind(this), error: function (xhr, status, err) {
                el.classList.add("invisible");

                console.error(this.props.url, status, err.toString());
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', "Please login first");
                        break;
                    default:
                        showMessage('fail', "Error getting appointment details");
                }
            }.bind(this)
        });
    },

    getInitialState: function () {

        return {
            firstRender: this.props.data.id, wrongFields: {}, schedule: EMPTY_SCHEDULE,
            month: moment(), selectedDate: moment().startOf("day"), hours: []
        }
    },

    // Every time this component receives new props the doctorprofile id should be checked. If
    // it's the same as stored for this appointment, the calendar should be restored to show
    // current appointment date. Otherwise information about chosen date should be cleared.
    componentWillReceiveProps: function (nextProps) {
        var appDate = moment.utc(this.props.editAppointmentTempFields.startTime);
        if (this.props.data.doctorProfileId != nextProps.data.doctorProfileId
            && nextProps.data.doctorProfileId != undefined && nextProps.data.doctorProfileId != ''
            && nextProps.data.doctorProfileId > -1) {

            if (nextProps.data.doctorProfileId
                == this.props.editAppointmentTempFields.doctorProfileId && this.state.month.month()
                == appDate.month() && this.state.month.year() == appDate.year()) {

                var selectedTime = appDate.utc().format('HH:mm');

                this.setState({
                    schedule: this.props.editAppointmentTempFields.currentCalendar,
                    selectedDate: appDate.utc().startOf("day"), selectedTime: selectedTime,
                    hours: this.props.editAppointmentTempFields.currentCalendar[appDate.utc().format('DD')
                    - 1].spans
                })
            }
            else {
                this.getCalendarData(nextProps.data.doctorProfileId, this.state.month.month(),
                    this.state.month.year());
                this.setState({
                    selectedDate: undefined, selectedTime: undefined
                })
            }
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
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = null;
        tempData.endTime = null;
        this.props.data.id === undefined || this.props.data.id === null ?
            this.props.dispatch(setNewAppointment(tempData)) :
            this.props.dispatch(setEditAppointment(tempData));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempWrongFields.startTime = true;
        this.setState({
            month: day.date, selectedDate: day.date, hours: day.hours, selectedTime: undefined,
            wrongFields: tempWrongFields
        });
    },

    selectTime: function (hour) {
        var startDate = moment.utc(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.start,
            "YYYY-MM-DD-HH:mm");
        var endDate = moment.utc(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.end,
            "YYYY-MM-DD-HH:mm Z");

        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = startDate.toDate();

        tempData.endTime = endDate.toDate();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempWrongFields.startTime = false;
        this.props.data.id === undefined || this.props.data.id === null ?
            this.props.dispatch(setNewAppointment(tempData)) :
            this.props.dispatch(setEditAppointment(tempData));
        this.setState({selectedTime: hour.start, wrongFields: tempWrongFields})
    },

    getCalendarData: function (doctorProfileId, monthNumber, yearNumber) {
        if (this.state.firstRender) {

            this.setState({
                firstRender: false
            });
            return;
        }
        if (doctorProfileId === '' || doctorProfileId === undefined || doctorProfileId === null) {
            this.setState({
                schedule: EMPTY_SCHEDULE, hours: [], selectedTime: undefined,
                selectedDate: undefined
            });
            showMessage('fail', 'Please choose a doctor first',
                'I have never seen such a stupid' + ' person');
        }
        else {

            $.ajax({
                url: "/api/getSchedule?doctorProfileId=" + doctorProfileId + "&month=" + monthNumber
                + "&year=" + yearNumber, dataType: 'json', headers: {
                    'Accept': 'application/json', 'Content-Type': 'application/json',
                }, type: 'GET', cache: false, success: function (data) {
                    var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
                    var appDate = moment.utc(this.props.editAppointmentTempFields.startTime);

                    if (doctorProfileId != this.props.editAppointmentTempFields.doctorProfileId
                        || monthNumber != appDate.month()) {

                        this.setState({
                            schedule: data, hours: this.state.selectedDate == undefined ? [] :
                                data[this.state.selectedDate.date() - 1].spans,
                            wrongFields: tempWrongFields, selectedDate: undefined,
                            selectedTime: undefined
                        });
                    }
                    else {

                        var selectedTime = appDate.utc().format('HH:mm');

                        this.setState({
                            schedule: this.props.editAppointmentTempFields.currentCalendar,
                            selectedDate: appDate.startOf("day"), selectedTime: selectedTime,
                            hours: this.props.editAppointmentTempFields.currentCalendar[appDate.format('DD')
                            - 1].spans
                        })
                    }

                }.bind(this), error: function (xhr, status, err) {

                    console.error(this.props.url, status, err.toString());
                    switch (err.toString) {
                        case 'Forbidden':
                            showMessage('fail', "Please login first");
                            break;
                        default:
                            showMessage('fail', "Error getting schedule");
                    }
                    this.setState({
                        schedule: EMPTY_SCHEDULE, hours: [], selectedTime: undefined,
                        selectedDate: undefined
                    });
                }.bind(this)
            });
        }
    },

    //componentWillUnmount: function () {
    //
    //},

    // Handler function for both Insurance Company select and Doctor Profile select.
    onChangeSelect (fieldName, value) {
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempData[fieldName] = value;

        if (value === undefined || value === null || value === '' || value.length === 0) {


            tempWrongFields[fieldName] = true;
            if (fieldName === 'doctorProfileId') {
                tempWrongFields.time = true;
                this.setState({
                    schedule: EMPTY_SCHEDULE, wrongFields: tempWrongFields, selectedDate: undefined,
                    selectedTime: undefined, hours: []
                })
            }
            else {
                this.setState({
                    wrongFields: tempWrongFields
                });
            }
        }
        else {

            tempWrongFields[fieldName] = false;
            this.setState({
                wrongFields: tempWrongFields
            });
        }

        switch (this.props.data.id) {
            case
            undefined || null
            :
                this.props.dispatch(setNewAppointment(tempData));
                break;
            default:
                this.props.dispatch(setEditAppointment(tempData));
                break;
        }
    },

    dispatchFields: function (fieldName, wrong, value) {

        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        var tempFields = JSON.parse(JSON.stringify(this.props.data));
        var fieldNames = fieldName.split('.');

        if (fieldNames.length > 1) {
            tempFields[fieldNames[0]][fieldNames[1]] = value;
        }
        else {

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

    addFieldToComponentState(fieldName, rule, event)
    {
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

            case 'dateBefore':
                var m = moment.utc(value, "DD/MM/YYYY", true);
                if (!m.isValid() || m.isAfter(moment())) {
                    this.dispatchFields(fieldName, true, value)
                }
                else {
                    this.dispatchFields(fieldName, false, value)
                }
                break;

            case 'boolean':

                switch (fieldName) {
                    case 'occuredByClinic':
                        this.markAppointmentOccured();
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

    checkBeforeSave: function (data) {
        var tempWrongFieldsToUpdate = (JSON.parse(JSON.stringify(this.state.wrongFields)));
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.patient.email)) {
            tempWrongFieldsToUpdate['patient.email'] = true;
        }
        if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(data.patient.phone)) {
            tempWrongFieldsToUpdate['patient.phone'] = true;
        }
        //if (!/^[0-9]{9,9}$/.test(data.patient.insuranceNumber)) {
        //    tempWrongFieldsToUpdate['patient.insuranceNumber'] = true;
        //}
        //if (!/^[0-9]{9,9}$/.test(data.patient.insuranceNumber)) {
        //    tempWrongFieldsToUpdate['patient.insuranceNumber'] = true;
        //}
        var m = moment.utc(data.startTime);
        if (!m.isValid()) {
            console.log('startTime field is not valid: ', data.startTime);
            tempWrongFieldsToUpdate['startTime'] = true;
        }
        if (!data.patient.name) {
            tempWrongFieldsToUpdate['patient.name'] = true;
        }
        //if (!data.patient.address) {
        //    tempWrongFieldsToUpdate['patient.address'] = true;
        //}
        if (!data.doctorProfileId) {
            tempWrongFieldsToUpdate['doctorProfileId'] = true;
        }
        var m = moment.utc(data.patient.birthDate, "DD/MM/YYYY", true);
        if (!m.isValid() || m.isAfter(moment.utc())) {
            tempWrongFieldsToUpdate['patient.birthDate'] = true;
        }

        this.setState({wrongFields: tempWrongFieldsToUpdate});

        for (var key in tempWrongFieldsToUpdate) {
            if (tempWrongFieldsToUpdate[key]) {
                console.log('found wrong field: ', key);
                return false;
            }
        }

        return true;
    },

    /*
     Converting pure text date to the full date format suitable for deserialization on backend.
     */
    addBirthDateOnSave: function (birthDate) {
        return moment.utc(birthDate, "DD/MM/YYYY", true).toDate();
    },

    prepareForSaving: function (data) {
        console.log('prepareForSaving', data);
        data.patient.birthDate = this.addBirthDateOnSave(data.patient.birthDate);
        if (this.props.currentAppointmentId === this.props.editAppointmentFlag) {
            data.created = undefined;
            if (data.startTime == this.props.editAppointmentTempFields.startTime) {
                data.startTime = moment.utc(data.startTime).toDate();
                data.endTime = moment.utc(data.endTime).toDate();
            }
            else {
                data.startTime = moment.utc(data.startTime, "YYYY-MM-DD-HH:mm Z").toDate();
                data.endTime = moment.utc(data.endTime, "YYYY-MM-DD-HH:mm Z").toDate();
            }
        }
        console.log('dates: ', data.patient.birthDate, data.startTime, data.endTime);
        return data;
    },

    handleSaveButtonClick: function (event) {

        event.preventDefault();
        // This component is not aware whether it's a new appointment or an existing one.
        // If no date were changed - no date set, and this will be detected as a wrong input
        // situation. To avoid this, before saving we set date to the existing one stored in a
        // backup set of fields if this is an existing appointment and no date were changed.
        //if (!this.props.data.startTime && this.props.currentAppointmentId === this.props.editAppointmentFlag) {
        //    var tempFields = JSON.parse(JSON.stringify(this.props.data));
        //    tempFields.startTime = moment.utc(this.props.editAppointmentTempFields.startTime);
        //    this.props.dispatch(setEditAppointment(tempFields));
        //}
        if (!this.checkBeforeSave(this.props.data)) {
            showMessage('fail', 'Please fill all the inputs first', 'Really, do it right way.');
            return;
        }

        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/schedule_appointment", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST',
            data: JSON.stringify(this.prepareForSaving(JSON.parse(JSON.stringify(this.props.data)))),
            cache: false, success: function (data) {
                el.classList.add("invisible");
                showMessage('success', 'Appointment saved successfully',
                    'You will receive tons' + ' of messages from us. Don\'t relax.');
                this.props.data.id == this.props.editAppointmentFlag ?
                    this.updateExistingAppointmentAfterSaving(data) :
                    this.addNewToListAfterSaving(data);

            }.bind(this), error: function (xhr, status, err) {
                el.classList.add("invisible");
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Not logged in', 'Please log in first you idiot.');
                        break;
                    default:
                        showMessage('fail', 'Failed saving appointment',
                            'Please try in a year, we' + ' have no' + ' idea what is going on');
                }
            }.bind(this)
        });
    },

    markAppointmentOccured: function() {
console.log("markAppointmentOccured");
        event.preventDefault();

        if (this.props.data.id == undefined) {
            showMessage('fail', 'Please save the appointment before');
            return;
        }

        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/markAppointmentOccured?id="+this.props.data.id, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST',
            data: JSON.stringify(this.prepareForSaving(JSON.parse(JSON.stringify(this.props.data)))),
            cache: false, success: function (data) {
                el.classList.add("invisible");
                showMessage('success', 'Appointment altered successfully',
                    'Message to the patient inviting to leave a review sent. It will be'
                    + ' both populated in your dashboard and available online to your potential'
                    + ' clients immediately after the patient completes it.');
            }.bind(this), error: function (xhr, status, err) {
                el.classList.add("invisible");
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Not logged in', 'Please log in first you idiot.');
                        break;
                    default:
                        showMessage('fail', 'Failed altering appointment',
                            'Please try in a year, we' + ' have no' + ' idea what is going on');
                }
            }.bind(this)
        });
    },

    updateExistingAppointmentAfterSaving: function (data) {
        var tempAppointments = (JSON.parse(JSON.stringify(this.props.appointments)));
        for (var i = 0; i < tempAppointments.resultSet.length; i++) {
            if (tempAppointments.resultSet[i].id == data.id) {
                tempAppointments.resultSet[i] = data;
                break;
            }
        }
        this.props.dispatch(setAppointments(tempAppointments));
    },

    markCancelled: function (id) {

        var tempAppointments = (JSON.parse(JSON.stringify(this.props.appointments)));
        for (var i = 0; i < tempAppointments.resultSet.length; i++) {
            if (tempAppointments.resultSet[i].id == id) {
                tempAppointments.resultSet[i].state='deleted';
                break;
            }
        }
        this.props.dispatch(setAppointments(tempAppointments));
    },

    addNewToListAfterSaving: function (data) {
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
            }, month: moment(), selectedDate: moment().startOf("day"), schedule: EMPTY_SCHEDULE,
            hours: []
        });

        this.props.dispatch(setNewAppointment({
            "id": null, "startTime": null, "endTime": null, "comments": null, "confirmed": null,
            "cancelTime": null, "cancelledByPatient": null, "occuredByClinic": null,
            "doctorProfileId": null, "patient": {id: null}
        }));
    },

    render: function () {
        //console.log("This wrong fields: ", this.state.wrongFields);
        //console.log("This props fields: ", this.props);
        //console.log('current state', this.state);
        return (
                <form className="appointment-form">
                    <a className="cancel" onClick={this.props.handleAddClick}>
                        <i className="fa fa-plus" aria-hidden="true"></i>
                        <span>{this.props.data.id === this.props.editAppointmentFlag ?
                            'Discard changes and hide the form' : 'Hide novo marcação'}</span>
                    </a>
                    <fieldset>
                        <legend className="appointment-form__title header-form">
                            <span>Identificação</span>&nbsp;<span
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
                                    <input type="text" id="2"
                                           value={this.props.data.patient.address}
                                           onChange={this.addFieldToComponentState.bind(null, 'patient.address', 'notNull')}/>
                                </div>
                                <div
                                    className={this.state.wrongFields['patient.nif']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                    <label htmlFor="31">NIF<sup>*</sup></label>
                                    <input type="text" id="31" value={this.props.data.patient.nif}
                                           onChange={this.addFieldToComponentState.bind(null, 'patient.nif', 'nif')}/>
                                </div>
                                <div
                                    className={this.state.wrongFields['patient.insuranceNumber']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                    <label htmlFor="3">Numero utente
                                        <br/>de saúde<sup>*</sup></label>
                                    <input type="text" id="3"
                                           value={this.props.data.patient.insuranceNumber}
                                           onChange={this.addFieldToComponentState.bind(null, 'patient.insuranceNumber', 'insuranceNumber')}/>
                                </div>
                            </div>

                            <div className="appointment-form-block appointment-form-block-right">
                                <div
                                    className={this.state.wrongFields['patient.birthDate']?'appointment-form__item invalid-input':'appointment-form__item'}>
                                    <label htmlFor="4">Data nascimento<sup>*</sup></label>

                                    <input type="text" id="4"
                                           value={this.props.data.patient.birthDate}
                                           onChange={this.addFieldToComponentState.bind(null, 'patient.birthDate', 'dateBefore')}/>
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
                        <legend className="appointment-form__title header-form">
                            <span>Pedido de marcação</span>&nbsp;<span
                            className="header-form--lower">(consulta, exame)</span></legend>
                        <div className="appointment-form-container">
                            <div className="appointment-form-block appointment-form-block-left">
                                <div className="form-options form-options-radio form-options--appointments">
                                    <div className="appointment-form__item">
                                        <input type="radio" id={'radio4'+this.props.data.id+'n1'}
                                               name="appointment-form-radio"
                                               checked={this.props.data.firstConsultation}
                                               onChange={this.addFieldToComponentState.bind(null, 'firstConsultation', 'boolean')}/>
                                        <label htmlFor={'radio4'+this.props.data.id+'n1'}>1º
                                            consulta</label>
                                    </div>

                                    <div className="appointment-form__item">
                                        <input type="radio" id={'radio5'+this.props.data.id+'n2'}
                                               name="appointment-form-radio"
                                               checked={!this.props.data.firstConsultation}
                                               onChange={this.addFieldToComponentState.bind(null, 'notFirstConsultation', 'boolean')}/>
                                        <label
                                            htmlFor={'radio5'+this.props.data.id+'n2'}>Subsequente</label>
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

                                <span className="form__item form__item--notice">
                                    Once you choose that a patient came, a message inviting them to leave a review for a doctor and your clinic will be automatically sent. There is no way to cancel this operation.
                                </span>

                                <div className="appointment-form__item">
                                    <label>Cliente chegou</label>

                                    <div className="form-options form-options-radio form-options--appointments">
                                        <div className="appointment-form__item">
                                            <input type="radio"
                                                   id={'radio41'+this.props.data.id+'n1'}
                                                   name="appointment-form-checkbox"
                                                   checked={this.props.data.occuredByClinic}
                                                   onChange={this.addFieldToComponentState.bind(null, 'occuredByClinic', 'boolean')}/>
                                            <label
                                                htmlFor={'radio41'+this.props.data.id+'n1'}>Sim</label>
                                        </div>
                                        <div className="appointment-form__item">
                                            <input type="radio"
                                                   id={'radio41'+this.props.data.id+'n2'}
                                                   name="appointment-form-checkbox"
                                                   checked={!this.props.data.occuredByClinic}
                                                   onChange={this.addFieldToComponentState.bind(null, 'notOccuredByClinic', 'boolean')}/>

                                            <label htmlFor={'radio41'+this.props.data.id+'n2'}
                                                   className="negative">Não</label>
                                        </div>
                                    </div>
                                </div>
                                <a className="edit edit--cancel"
                                   onClick={showMessage.bind(null, 'confirm', 'Cancelar marcacao?', 'Are you sure?')}><i
                                    className="fa fa-trash"
                                    aria-hidden="true"></i>De-marcar
                                    consulta</a>
                            </div>

                            <div className="appointment-form-block appointment-form-block-right">
                                <Calendar selectDate={this.selectDate}
                                          nextMonth={this.nextMonth}
                                          previousMonth={this.previousMonth}
                                          selectTime={this.selectTime}
                                          selectedTime={this.state.selectedTime}
                                    //will show selected date green if it's the past
                                          alwaysShowSelectedDate={true}
                                          schedule={this.state.schedule}
                                          hours={this.state.hours}
                                          month={this.state.month}
                                          selectedDate={this.state.selectedDate}
                                          invalidInput={this.state.wrongFields.startTime}
                                          forEdit={true}
                                          editAppointmentTempFields={this.props.editAppointmentTempFields}
                                          editAppointmentTemp={this.props.editAppointment}/>
                            </div>
                        </div>
                    </fieldset>

                    <button className="btn form__btn"
                            onClick={this.handleSaveButtonClick}>
                        <span>{this.props.data.id === this.props.editAppointmentFlag ? 'Alterar' :
                            'Marcar'}</span>
                    </button>
                </form>
        );
    }
});

module.exports = AppointmentEditSharedComponent;
