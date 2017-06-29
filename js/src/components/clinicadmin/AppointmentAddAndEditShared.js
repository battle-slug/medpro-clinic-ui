var React = require('react');
var Select = require('react-select');
var moment = require('moment');
var DOMPurify = require('dompurify');
require('moment/locale/pt');
import Calendar from './Calendar.js'
import {EMPTY_SCHEDULE} from './constants.js'
import {setEditAppointment, setEditAppointmentTempFields, setNewAppointment, setWrongFieldsInEditAppointment, setWrongFieldsInNewAppointment, setAppointments} from './Actions.js'
import {removeBusyFromChosenDate, showMessage, hideMessage, showSpinner, hideSpinner, setValueToState, renderOption, renderValue, charactersLeft} from './utils.js'
import {Validator} from './Validator.js';
import {SANITIZING_ERROR, DOCTOR_NOT_SELECTED_ERROR, TIME_NOT_SELECTED_ERROR} from './ValidationErrors.js';
import {TEXTAREA_MAX_VALUE} from './constants.js';

var AppointmentAddAndEditShared = React.createClass({

    componentDidMount: function () {
        // If passed data is existing appointment, get its full details.
        this.getInsuranceCompanies();
        if (this.props.currentAppointmentId === this.props.editAppointmentFlag) {
            this.getAppointmentDetails(this.getCalendarData);
            document.getElementById('confirm-button').addEventListener("click",
                this.handleDelete.bind(this, this.props.currentAppointmentId));
        }
    },

    handleDelete: function (id) {
        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/cancelAppointment?id=" + id, dataType: 'json', headers: {
                'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
            }, type: 'DELETE', cache: false, success: function (data) {
               hideSpinner();
                hideMessage('confirm');
                this.markCancelled(id);
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                hideMessage('confirm');
                showMessage('fail', 'Falha a cancelar o compromisso', ['Por favor, tente novamente mais tarde']);
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getInsuranceCompanies: function () {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
        }

        $.ajax({
            url: "/api/inscompanies?self=true", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json'
            }, type: 'GET', cache: false, success: function (data) {
                var options = [];
                for (var i = 0; i < data.length; i++) {
                    options.push(new option(data[i].id, data[i].name))
                }
                ;
                this.setState({optionsIns: options});
            }.bind(this), error: function (xhr, status, err) {
                console.error(xhr, status, err);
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
        showSpinner();
        $.ajax({
            url: "/api/getAppointmentDetails?id=" + this.props.currentAppointmentId,
            dataType: 'json', cache: false, success: function (data) {
                this.props.dispatch(setEditAppointment(this.addBirthDateOnFirstRender(data)));
                this.props.dispatch(setEditAppointmentTempFields(data));

                var isDisabled = data.past || data.state.type == 'deleted';

                this.setState({
                    isDisabled: isDisabled,
                    month: moment.utc(data.startTime),
                    selectedDate: moment.utc(data.startTime).startOf('day'),
                    selectedTime: moment.utc(data.startTime).format('HH:mm'),
                    schedule: data.currentCalendar,
                    hours: data.currentCalendar[moment.utc(data.startTime).format('DD')
                    - 1].spans
                });
                this.forceUpdate();
                //callback(data.doctorProfileId, moment.utc(data.startTime).month(),
                //    moment.utc(data.startTime).year(), true);
                hideSpinner();
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                console.error(this.props.url, status, err.toString());
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', "Não iniciou sessão", ['Faça o login primeiro para concluir a operação']);
                        break;
                    default:
                        showMessage('fail', "Erro ao obter detalhes do compromisso", []);
                }
            }.bind(this)
        });
    },

    getInitialState: function () {

        return {
            //firstRender: this.props.data.id,
            wrongFields: {}, schedule: EMPTY_SCHEDULE,
            month: moment(), selectedDate: moment().startOf("day"), hours: []
        }
    },

    // Every time this component receives new doctor or month the doctorprofile id should be checked. If
    // it's the same as stored for this appointment, the calendar should be restored to show
    // current appointment date. Otherwise information about chosen date should be cleared.
    onDoctorOrMonthChange: function (doctorProfileId, month) {
        var appDate = moment.utc(this.props.editAppointmentTempFields.startTime);
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        if (doctorProfileId != undefined && doctorProfileId != ''
            && doctorProfileId > -1) {
            if (doctorProfileId
                == this.props.editAppointmentTempFields.doctorProfileId && month.month()
                == appDate.month() && month.year() == appDate.year()) {
                var selectedTime = appDate.utc().format('HH:mm');
                var hours = this.props.editAppointmentTempFields.currentCalendar[appDate.utc().format('DD')
                - 1].spans;
                tempWrongFields.startTime = false;
                if (!this.props.isEditModule) {
                    // console.log('Dispatching fields for new appointment,', tempFields, tempWrongFields);
                    this.props.dispatch(setWrongFieldsInNewAppointment(tempWrongFields));
                }
                else {
                    // console.log('Dispatching fields for edit appointment,', tempFields, tempWrongFields);
                    this.props.dispatch(setWrongFieldsInEditAppointment(tempWrongFields));
                }
                this.setState({
                    wrongFields: tempWrongFields,
                    schedule: this.props.editAppointmentTempFields.currentCalendar,
                    selectedDate: appDate.utc().startOf("day"),
                    selectedTime: selectedTime,
                    hours: hours
                })
            }
            else {
                this.getCalendarData(doctorProfileId, month.month(),
                    month.year());
            }
        }
    },

    previousMonth: function () {
        if (this.state.isDisabled) {
            return;
        }
        var month = this.state.month.add(-1, "M");
        this.onDoctorOrMonthChange(this.props.data.doctorProfileId, month);
        this.setState({month: month});
    },

    nextMonth: function () {
        console.log('nextMonth clicked ');
        if (this.state.isDisabled) {
            return;
        }
        var month = this.state.month.add(1, "M");
        this.onDoctorOrMonthChange(this.props.data.doctorProfileId, month);
        this.setState({month: month});
    },

    selectDate: function (day) {
        if (this.state.isDisabled) {
            return;
        }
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
        if (this.state.isDisabled) {
            return;
        }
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
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        if (doctorProfileId === '' || doctorProfileId === undefined || doctorProfileId === null) {
            this.setState({
                schedule: EMPTY_SCHEDULE,
                hours: [],
                selectedTime: undefined,
                selectedDate: undefined,

            });
            showMessage('fail', 'Escolha primeiro um médico',
                []);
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
                            schedule: data,
                            hours: this.state.selectedDate == undefined ? [] :
                                data[this.state.selectedDate.date() - 1].spans,
                            wrongFields: tempWrongFields,
                            selectedDate: undefined,
                            selectedTime: undefined
                        });
                    }
                    else {

                        var selectedTime = appDate.utc().format('HH:mm');

                        this.setState({
                            schedule: this.props.editAppointmentTempFields.currentCalendar,
                            selectedDate: appDate.startOf("day"),
                            selectedTime: selectedTime,
                            hours: this.props.editAppointmentTempFields.currentCalendar[appDate.format('DD')
                            - 1].spans
                        })
                    }

                }.bind(this), error: function (xhr, status, err) {

                    console.error(this.url, status, err.toString());
                    switch (err.toString) {
                        case 'Forbidden':
                            showMessage('fail', "Não iniciou sessão",['Faça o login primeiro para concluir a operação']);
                            break;
                        default:
                            showMessage('fail', "Erro ao obter o cronograma",[]);
                    }
                    this.setState({
                        schedule: EMPTY_SCHEDULE, hours: [], selectedTime: undefined,
                        selectedDate: undefined
                    });
                }.bind(this)
            });
        }
    },

    // Handler function for both Insurance Company select and Doctor Profile select.
    onChangeSelect (fieldName, value) {
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        tempData[fieldName] = value;

        if (value === undefined || value === null || value === '' || value.length === 0) {


            tempWrongFields[fieldName] = true;
            if (fieldName === 'doctorProfileId') {
                tempWrongFields.time = true;
                this.setState({
                    schedule: EMPTY_SCHEDULE,
                    wrongFields: tempWrongFields,
                    selectedDate: undefined,
                    selectedTime: undefined, hours: []
                });
            }
            else {
                this.setState({
                    wrongFields: tempWrongFields
                });
            }
        }
        else {
            if (fieldName === 'doctorProfileId') {
                this.onDoctorOrMonthChange(value, this.state.month);
            }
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

    /*
     Converting pure text date to the full date format suitable for deserialization on backend.
     */
    addBirthDateOnSave: function (birthDate) {
        return moment.utc(birthDate, "DD/MM/YYYY", true).toDate();
    },

    prepareForSaving: function (data) {
        // console.log('prepareForSaving', data);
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
        // console.log('dates: ', data.patient.birthDate, data.startTime, data.endTime);
        return data;
    },

    setField: function (fieldName, wrong, value, type) {
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
        if (type) {
            tempWrongFields[type][fieldName] = wrong;
            tempFields[type][fieldName] = value;
        } else {
            tempWrongFields[fieldName] = wrong;
            tempFields[fieldName] = value;
        }
        if (!this.props.isEditModule) {
            // console.log('Dispatching fields for new appointment,', tempFields, tempWrongFields);
            this.props.dispatch(setWrongFieldsInNewAppointment(tempWrongFields));
            this.props.dispatch(setNewAppointment(tempFields));
        }
        else {
            // console.log('Dispatching fields for edit appointment,', tempFields, tempWrongFields);
            this.props.dispatch(setWrongFieldsInEditAppointment(tempWrongFields));
            this.props.dispatch(setEditAppointment(tempFields));
        }
    },

    addBooleanField(fieldName, type, event) {
        switch (fieldName) {
            case 'occuredByClinic':
                this.setField('occuredByClinic', false, true, type);
                break;

            case 'notOccuredByClinic':
                this.setField('occuredByClinic', false, false, type);
                break;
            case 'firstConsultation':
                this.setField('firstConsultation', true, true, type);
                break;

            case 'notFirstConsultation':
                this.setField('firstConsultation', false, false, type);
                break;
        }
    },

    checkAndAddField(fieldName, type, event) {
        var value = event.target.value;
        // Validate value with a function of which name coincides with the field name.
        // Returns error message or undefined. If field name contains 'password',
        // should be validated separately.
        var validationResult = Validator[fieldName](value);
        // Sanitize value. No html tags allowed. If the value contains html tags,
        // the result will differ. If the value is safe, the same value will be returned.
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var prohibitedTagsError = sanitizedValue !== value ? SANITIZING_ERROR : false;
        this.setField(fieldName, prohibitedTagsError ? prohibitedTagsError : validationResult,
            value, type);
    },

    validateAllPatientFieldsBeforeSaving: function (errors, tempWrongFields) {
        var requiredFields = ['name', 'address', 'nif', 'birthDate', 'phone',
            'email', 'cardNumber','insuranceNumber'];
        for (var i = 0; i < requiredFields.length; i++) {
            var error = Validator[requiredFields[i]](this.props.data.patient[requiredFields[i]]);
            if (error) {
                tempWrongFields[requiredFields[i]] = error;
                errors.push(error);
            }
            else {
                tempWrongFields[requiredFields[i]] = false;
            }
        }
    },

    sanitizeAllPatientFieldsBeforeSaving: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['name', 'address', 'nif', 'birthDate', 'phone',
            'email', 'cardNumber','insuranceNumber'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.props.data.patient[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    // We only need to validate two very specific fields for the appointment: that doctorId and
    // appointment time are selected. So I decided not to put it in the validator.
    validateAppointmentFields: function(errors, tempWrongFields) {
        if (!this.props.data.startTime || this.props.data.startTime =='') {
            tempWrongFields.time = TIME_NOT_SELECTED_ERROR;
            errors.push(TIME_NOT_SELECTED_ERROR);
        }
        if (!this.props.data.doctorProfileId || this.props.data.doctorProfileId == '') {
            tempWrongFields.time = DOCTOR_NOT_SELECTED_ERROR;
            errors.push(DOCTOR_NOT_SELECTED_ERROR);
        }
    },

    sanitizeAppointmentFields: function (errors, tempWrongFields) {
        var fieldsToSanitize = ['comments'];
        var sanitizingErrors = [];
        for (var i = 0; i < fieldsToSanitize.length; i++) {
            var fieldName = fieldsToSanitize[i];
            var value = this.props.data[fieldName];
            if (value) {
                var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
                var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
                if (sanitizingError) {
                    tempWrongFields[fieldName] = sanitizingError;
                    sanitizingErrors.push(sanitizingError);
                }
                else {
                    tempWrongFields[fieldName] =
                        tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
                }
            }
            else {
                tempWrongFields[fieldName] =
                    tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
            }
        }
        if (sanitizingErrors.length > 0) {
            errors.push(SANITIZING_ERROR);
        }
    },

    handleSaveButtonClick: function (event) {

        if (this.state.isDisabled) {
            showMessage('fail', 'Erro', ['Você não pode alterar o compromisso cancelado ou passado.']);
            return;
        }

        event.preventDefault();
        // This component is not aware whether it's a new appointment or an existing one.
        // If no date were changed - no date set, and this will be detected as a wrong input
        // situation. To avoid this, before saving we set date to the existing one stored in a
        // backup set of fields if this is an existing appointment and no date were changed.
        //if (!this.props.data.startTime && this.props.currentAppointmentId ===
        // this.props.editAppointmentFlag) { var tempFields =
        // JSON.parse(JSON.stringify(this.props.data)); tempFields.startTime =
        // moment.utc(this.props.editAppointmentTempFields.startTime);
        // this.props.dispatch(setEditAppointment(tempFields)); }
        event.preventDefault();
        var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
        var errors = [];

        this.validateAllPatientFieldsBeforeSaving(errors, tempWrongFields.patient);
        this.sanitizeAllPatientFieldsBeforeSaving(errors, tempWrongFields.patient);
        this.validateAppointmentFields(errors, tempWrongFields);
        this.sanitizeAppointmentFields(errors, tempWrongFields);

        if (!this.props.isEditModule) {
            this.props.dispatch(setWrongFieldsInNewAppointment(tempWrongFields));
        }
        else {
            this.props.dispatch(setWrongFieldsInNewAppointment(tempWrongFields));
        }

        if (errors.length > 0) {
            showMessage('fail', 'Erro', errors);
            this.setState({
                saveError: true, justSaved: true, saveMessages: ["Verifique os dados inseridos"]
            });
            return;
        }

        showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/schedule_appointment", dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST',
            data: JSON.stringify(this.prepareForSaving(JSON.parse(JSON.stringify(this.props.data)))),
            cache: false, success: function (data) {
                // console.log('Status 200!!!');
                hideSpinner();
                showMessage('success', 'O compromisso foi salvo com sucesso',
                    ['A notificação de e-mail com data, hora, endereço e nome do médico' + ' foi enviada para o e-mail do paciente.']);
                // Temporarily commenting as current save returns object which is incopatible with
                // the list of appointments.
                //this.props.data.id == this.props.editAppointmentFlag ?
                //    this.updateExistingAppointmentAfterSaving(data) :
                //    this.addNewToListAfterSaving(data);

            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Não iniciou sessão', ['Faça o login primeiro para concluir a operação']);
                        break;
                    default:
                        // console.log('Error saving appointment,', err.toString, status, xhr);
                        showMessage('fail', 'Nomeação salvar falhou',
                            ['Por favor, tente novamente mais tarde.']);
                }
            }.bind(this)
        });
    },

    markAppointmentOccured: function() {

        event.preventDefault();

        if (this.props.data.id == undefined) {
            showMessage('fail', 'Por favor, salve a nomeação antes', []);
            return;
        }

      showSpinner();
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/markAppointmentOccured?id="+this.props.data.id, dataType: 'json', headers: {
                'Accept': 'application/json', 'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            }, type: 'POST',
            data: JSON.stringify(this.prepareForSaving(JSON.parse(JSON.stringify(this.props.data)))),
            cache: false, success: function (data) {
                hideSpinner();
                showMessage('success', 'O compromisso foi alterado com sucesso',
                    ['Mensagem para o paciente convidando para deixar um comentário enviado.'
                    + ' Será preenchido em seu painel de controle e disponível on-line para seus potenciais clientes imediatamente após a conclusão do paciente.']);
                this.addBooleanField('occuredByClinic', null, null)
            }.bind(this), error: function (xhr, status, err) {
                hideSpinner();
                switch (err.toString) {
                    case 'Forbidden':
                        showMessage('fail', 'Não iniciou sessão', ['Faça o login primeiro para concluir a operação']);
                        break;
                    default:
                        showMessage('fail', 'Cancelamento do compromisso de alteração',
                            ['Por favor, tente novamente mais tarde.']);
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
        console.log('updateExistingAppointmentAfterSaving',tempAppointments );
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
      return (
        <form className="form form--appointments-page">
            <button type="reset" className="cancel" onClick={this.props.handleAddClick}>
                <i className="fa fa-close" aria-hidden="true"></i>
                <span>{this.state.isDisabled?'Fechar formulário':'Descarte as alterações não guardadas e esconda o formulário'}</span>
            </button>
            <fieldset>
                <legend className="form__header">
                    <span>Identificação&nbsp;<span className="form__header--lower">pessoal e contactos</span></span>
                    {this.state.isDisabled?null:this.props.isEditModule? <button type="button" className="edit edit--cancel"
                       onClick={showMessage.bind(null, 'confirm', 'Cancelar marcacao?', 'Você tem certeza?')}><i
                        className="fa fa-trash"
                        aria-hidden="true"></i>De-marcar
                        consulta
                    </button> : null}
                </legend>

                {this.state.isDisabled? <div className="form__item">
                    <span className="form__label"></span>
                    <p className="warning-text">
                        <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                    <span>
                      Isso é cancelado / compromisso passado. Você não pode editar o compromisso ou compromisso cancelado que já está no passado. Todos os controles e campos de entrada estão desativados. Você ainda pode enviar e enviar por e-mail convidando o paciente a deixar a revisão, se você não fez isso antes.
                    </span>
                    </p>

                </div>:null}

                <div
                    className={this.props.wrongFields.patient.name?'form__item invalid-input':'form__item'}>
                    <label htmlFor="name">Nome completo<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="name"
                           value={this.props.data.patient.name?this.props.data.patient.name:''}
                           onChange={this.checkAndAddField.bind(null,'name', 'patient')}
                           placeholder="Write your name and surname"/>
                </div>

                <div
                    className={this.props.wrongFields.patient.address?'form__item invalid-input':'form__item'}>
                    <label htmlFor="address">Morada<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="address"
                           value={this.props.data.patient.address?this.props.data.patient.address:''}
                           onChange={this.checkAndAddField.bind(null, 'address', 'patient')}
                           placeholder="Write your address"/>
                </div>
                <div
                    className={this.props.wrongFields.patient.nif?'form__item invalid-input':'form__item'}>
                    <label htmlFor="nif">NIF<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="nif"
                           value={this.props.data.patient.nif?this.props.data.patient.nif:''}
                           onChange={this.checkAndAddField.bind(null, 'nif', 'patient')}
                           placeholder="123456789"/>
                </div>


                <div className="form__item">
                    <label>Seguro subsistema<sup>*</sup></label>

                    <Select ref="stateSelect"
                            options={this.state.optionsIns}
                            optionRenderer={renderOption.bind(this)}
                            value={this.props.data.insuranceCompanyId}
                            onChange={this.onChangeSelect.bind(this, 'insuranceCompanyId')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            disabled = {this.state.isDisabled}
                            placeholder="Seguro subsistema"/>
                </div>

                <div
                    className={this.props.wrongFields.patient.cardNumber?'form__item invalid-input':'form__item'}>
                    <label htmlFor="card-number">Numero de cartão<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="card-number"
                           value={this.props.data.patient.cardNumber?this.props.data.patient.cardNumber:''}
                           onChange={this.checkAndAddField.bind(null, 'cardNumber','patient')} placeholder="Write your card number"/>
                </div>

                <div
                    className={this.props.wrongFields.patient.birthDate?'form__item invalid-input':'form__item'}>
                    <label htmlFor="birthdate">Data nascimento<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="birthdate"
                           value={this.props.data.patient.birthDate?this.props.data.patient.birthDate:''}
                           onChange={this.checkAndAddField.bind(null, 'birthDate','patient')}
                           placeholder="DD/MM/YYYY"/>
                </div>

                <div
                    className={this.props.wrongFields.patient.phone?'form__item invalid-input':'form__item'}>
                    <label htmlFor="contact-phone">Contacto telefónico<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="contact-phone"
                           value={this.props.data.patient.phone?this.props.data.patient.phone:''}
                           onChange={this.checkAndAddField.bind(null, 'phone', 'patient')}
                           placeholder="+351 0 000 0000"/>
                </div>
                <div
                    className={this.props.wrongFields.patient.email?'form__item invalid-input':'form__item'}>
                    <label htmlFor="email">Email<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="email"
                           value={this.props.data.patient.email?this.props.data.patient.email:''}
                           onChange={this.checkAndAddField.bind(null, 'email', 'patient')}
                           placeholder="name@example.com"/>
                </div>

                <div className={this.props.wrongFields.patient.insuranceNumber?'form__item invalid-input':'form__item'}>
                    <label htmlFor="insurance-number">Numero utente
                        <br/>de saúde<sup>*</sup></label>
                    <input disabled = {this.state.isDisabled}
                           type="text" id="insurance-number"
                           value={this.props.data.patient.insuranceNumber?this.props.data.patient.insuranceNumber:''}
                           onChange={this.checkAndAddField.bind(null, 'insuranceNumber', 'patient')}
                           placeholder="Write your I don't know how to translate"/>
                </div>
            </fieldset>

            <fieldset>
                <legend className="form__header">
                    <span>Pedido de marcação&nbsp;<span
                    className="form__header--lower">(consulta, exame)</span></span>
                </legend>

                <div className="form__item">
                    <span className="form__label"></span>
                    <div className="form__options form__options--radio">
                        <div className="form__item">
                            <input disabled = {this.state.isDisabled}
                                   type="radio" id={'consult'+this.props.data.id+'n1'}
                                   name="appointment-form-radio"
                                   checked={this.props.data.firstConsultation}
                                   onChange={this.addBooleanField.bind(null, 'firstConsultation', null)}/>
                            <label htmlFor={'consult'+this.props.data.id+'n1'}>1º
                                consulta</label>
                        </div>

                        <div className="form__item">
                            <input disabled = {this.state.isDisabled}
                                   type="radio" id={'consult'+this.props.data.id+'n2'}
                                   name="appointment-form-radio"
                                   checked={!this.props.data.firstConsultation}
                                   onChange={this.addBooleanField.bind(null, 'notFirstConsultation', null)}/>
                            <label
                                htmlFor={'consult'+this.props.data.id+'n2'}>Subsequente</label>
                        </div>
                    </div>
                </div>

                <div className={this.props.wrongFields.doctorProfileId?'form__item invalid-input':'form__item'}>
                    <label>Nome do médico<sup>*</sup></label>

                    <Select ref="stateSelect"
                            options={this.props.optionsDoctors}
                            optionRenderer={renderOption.bind(this)}
                            value={this.props.data.doctorProfileId+''}
                            onChange={this.onChangeSelect.bind(this, "doctorProfileId")}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            disabled = {this.state.isDisabled}
                            placeholder="Nome do médico"/>
                </div>

                <div className={this.props.wrongFields.comments?'form__item form__item--textarea invalid-input':'form__item form__item--textarea'}>
                    <div className="form__counter">
                      <span>Pode inserir mais {charactersLeft(this.props.data.comments)} caracteres</span>
                    </div>
                    <label htmlFor="comment">Obcervações</label>
                    <textarea disabled = {this.state.isDisabled}
                              id="comment"
                              value={this.props.data.comments?this.props.data.comments:''}
                              maxLength={TEXTAREA_MAX_VALUE}
                              onChange={this.checkAndAddField.bind(null, 'comments', null)}
                              placeholder="Write your comment here">
                    </textarea>
                </div>

                {this.props.isEditModule? <div className="form__item">
                  <span className="form__label"></span>
                  <p className="warning-text">
                    <i className="fa fa-exclamation-triangle" aria-hidden="true"></i>
                    <span>
                      Uma vez que você escolheu um paciente, uma mensagem convidando-os a deixar uma revisão para um médico e sua clínica serão enviados automaticamente. Não há nenhuma maneira para cancelar esta operação. Essa mensagem pode ser enviada apenas uma vez.
                    </span>
                  </p>

                </div>:null}

                {this.props.isEditModule?<div className="form__item">
                    <label>Cliente chegou</label>

                    <div className="form__options form__options--radio">
                        <div className="form__item">
                            <input type="radio"
                                   id={'occured'+this.props.data.id+'n1'}
                                   name="appointment-form-checkbox"
                                   checked={this.props.data.occuredByClinic}
                                   onChange={this.markAppointmentOccured}/>
                            <label
                                htmlFor={'occured'+this.props.data.id+'n1'}>Sim</label>
                        </div>
                        <div className="form__item">
                            <input type="radio"
                                   id={'occured'+this.props.data.id+'n2'}
                                   name="appointment-form-checkbox"
                                   checked={!this.props.data.occuredByClinic}
                                   onChange={this.addBooleanField.bind(null, 'notOccuredByClinic', null)}/>

                            <label htmlFor={'occured'+this.props.data.id+'n2'}
                                   className="negative">Não</label>
                        </div>
                    </div>
                </div>:null}

                <Calendar selectDate={this.selectDate}
                          isDisabled={this.state.isDisabled}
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

            </fieldset>
            {this.state.isDisabled?null:
            <button className="btn form__btn"
                    onClick={this.handleSaveButtonClick}>
                <span>{this.props.data.id === this.props.editAppointmentFlag ? 'Alterar' :
                    'Marcar'}</span>
            </button>}
        </form>
      );
    }
});

module.exports = AppointmentAddAndEditShared;
