var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {} from './actions.js'
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');
import{formUrl, setValueToState, renderOption, renderValue, loadDataFromServer, updateFilterValue,
    getAsyncSearchResults, findNameById} from './utils.js'
import {setAppointmentsFilter, setAppointments} from './actions.js'

var HeaderWithSearchAppointmentsLine = React.createClass({

    propTypes: {
        label: React.PropTypes.string, searchable: React.PropTypes.bool
    },

    getInitialState()
    {
        return {
            searchable: true, specialityId: this.props.appointmentsFilter.specialityId,
            patientFoundName: this.props.appointmentsFilter.patientFoundName,
            doctorprofileId: this.props.appointmentsFilter.doctorprofileId,
            patientId: this.props.appointmentsFilter.patientId,
            phone: this.props.appointmentsFilter.phone,
            appointmentState: this.props.appointmentsFilter.appointmentState,
            orderBy: this.props.appointmentsFilter.orderBy,
            beginning: this.props.appointmentsFilter.beginning,
            end: this.props.appointmentsFilter.end,
            appointmentStateOptions: [{value: 'ACTIVE', label: 'active'},
                {value: 'deleted', label: 'cancelled'}, {value: 'all', label: 'all'}],
            orderOptions: [{value: 'date', label: 'by date'}, {value: 'doctor', label: 'by doctor'},
                {value: 'patient', label: 'by patient'}, {value: 'phone', label: 'by phone'}],

            patientFound: '', phoneFound: ''
        };
    },

    componentWillUnmount: function () {
        this.props.dispatch(setAppointmentsFilter({
            specialityId: this.state.specialityId, doctorprofileId: this.state.doctorprofileId,
            patientId: this.state.patientId, phone: this.state.phone,
            appointmentState: this.state.appointmentState, orderBy: this.state.orderBy,
            beginning: this.state.beginning, end: this.state.end,
            patientFound: this.state.patientFound, phoneFound: this.state.phoneFound
        }))
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = formUrl('/api/clinic_administration/appointments', [{
                name: 'doctorprofileId', value: this.state.doctorprofileId
            }, {
                name: 'patientId', value: this.state.patientId
            }, {
                name: 'specialityId', value: this.state.specialityId
            }, {
                name: 'phone', value: this.state.phone
            }, {
                name: 'appointmentState', value: this.state.appointmentState
            }, {
                name: 'orderBy', value: this.state.orderBy
            }, {
                name: 'beginning', value: this.state.beginning == undefined ? undefined :
                    this.state.beginning.format("YYYY-MM-DD")
            }, {
                name: 'end',
                value: this.state.end == undefined ? undefined : this.state.end.format("YYYY-MM-DD")
            }]);
            loadDataFromServer(url, this.props.dispatch, setAppointments);
        }
    },

    storeValueAndName: function (fieldName, value) {
        switch (fieldName){
            case 'patientId':
                var name = findNameById.call(this, 'patientFound', value);
                this.setState({patientId: value, patientFoundName: name})
        }
    },





    render: function () {
        console.log('patientFoundName', this.state.patientFoundName);
        return (
            <section className="main-header">
                <a href="#" className="logo-admin"></a>

                <div className="select-search">

                    <Select ref="stateSelect"
                            options={this.props.optionsSpec}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.specialityId}
                            onChange={setValueToState.bind(this, 'specialityId')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="especialidad"/>


                    <Select ref="stateSelect"
                            options={this.props.optionsDoctors}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.doctorprofileId}
                            onChange={setValueToState.bind(this, 'doctorprofileId')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="medico"/>


                    <Select ref="stateSelect"
                            asyncOptions={getAsyncSearchResults.bind(this, '/api/findPatientByName?input='
            , 'patientFound')}
                            value={this.state.patientFoundName}
                            onChange={this.storeValueAndName.bind(this, 'patientId')}
                            noResultsText="No result found"
                            clearAllText="Clear value"
                            searchingText="searching text"
                            searchPromptText="start typing to search"
                            placeholder="start typing"
                            cacheAsyncResults={true}/>

                    <Select ref="stateSelect"
                            asyncOptions={getAsyncSearchResults.bind(this, '/api/findPatientPhone?input=', 'phoneFound')}
                            value={this.state.phone}
                            onChange={setValueToState.bind(this, 'phone')}
                            noResultsText="No result found"
                            clearAllText="Clear value"
                            searchingText="searching text"
                            searchPromptText="start typing to search"
                            placeholder="start typing"
                            cacheAsyncResults={true}/>

                    <Select ref="stateSelect"
                            options={this.state.appointmentStateOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.appointmentState}
                            onChange={setValueToState.bind(this, 'appointmentState')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="state"/>

                    <Select ref="stateSelect"
                            options={this.state.orderOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.orderBy}
                            onChange={setValueToState.bind(this, 'orderBy')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="ordenar por"/>
                </div>
                <div className="select-period">
                    <span className="select-period__label">Choose period</span>
                    <Datetime onChange={setValueToState.bind(this, 'beginning')}
                              isValidDate={this.isVacationDateValid}
                              timeFormat={false} value={this.state.beginning}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>

                    <Datetime onChange={setValueToState.bind(this, 'end')}
                              isValidDate={this.isVacationDateValid}
                              timeFormat={false} value={this.state.end}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>

                </div>
            </section>
        )
    }
});

module.exports = HeaderWithSearchAppointmentsLine;