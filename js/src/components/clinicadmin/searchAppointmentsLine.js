var React = require('react');
var Select = require('react-select');
import {} from './Actions.js'
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');
import{formUrl, renderOption, renderValue, loadDataFromServer, getAsyncSearchResults, findNameById,
  cleanedFiltersObject, setSelectValueToState} from './utils.js'
import {setAppointmentsFilter, setAppointments} from './Actions.js'

import ResetFiltersButton from './ResetFiltersButton.js';

var SearchAppointmentsLine = React.createClass({

    propTypes: {
      label: React.PropTypes.string, searchable: React.PropTypes.bool
    },

    getInitialState: function() {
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
        filterCounter: this.props.appointmentsFilter.filterCounter == undefined ? 0 : this.props.appointmentsFilter.filterCounter,

        appointmentStateOptions: [{value: 'ACTIVE', label: 'activado'},
            {value: 'deleted', label: 'cancelado'}, {value: 'all', label: 'todos'}],
        orderOptions: [{value: 'date', label: 'data'}, {value: 'doctor', label: 'medico'},
            {value: 'patient', label: 'paciente'}, {value: 'phone', label: 'telefone'}],

        patientFound: undefined, phoneFound: undefined
      };
    },

    // componentWillUnmount: function () {
    //   this.props.dispatch(setAppointmentsFilter({
    //     specialityId: this.state.specialityId, doctorprofileId: this.state.doctorprofileId,
    //     patientId: this.state.patientId, phone: this.state.phone,
    //     appointmentState: this.state.appointmentState, orderBy: this.state.orderBy,
    //     beginning: this.state.beginning, end: this.state.end,
    //     patientFound: this.state.patientFound, phoneFound: this.state.phoneFound
    //   }));
    // },
    //

    saveFiltersInState: function() {
      this.props.dispatch(setAppointmentsFilter({
        specialityId: this.state.specialityId,
        doctorprofileId: this.state.doctorprofileId,
        patientId: this.state.patientId,
        phone: this.state.phone,
        appointmentState: this.state.appointmentState,
        orderBy: this.state.orderBy,
        beginning: this.state.beginning,
        end: this.state.end,
        patientFound: this.state.patientFound,
        phoneFound: this.state.phoneFound,
        filterCounter: this.state.filterCounter
      }));
    },

    componentDidUpdate: function (prevProps, prevState) {
      if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
        var url = formUrl('/api/clinic_administration/appointments', [{
            name: 'doctorprofileId', value: this.state.doctorprofileId
        }, {
            name: 'name', value: this.state.patient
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
        this.saveFiltersInState();
      }
    },

    storeValueAndName: function (fieldName, value) {
      switch (fieldName){
        case 'patientId':
        var name = findNameById.call(this, 'patientFound', value);
        this.setState({patientId: value, patientFoundName: name})
      }
    },

    validDatesFrom: function(current) {
      var validTo = moment.utc(this.state.end, 'YYYY-MM-DD', true);
      if(this.state.end === undefined) {
        return current;
      }
      return current.isBefore(validTo);
    },

    validDatesTo: function(current) {
      var validFrom = moment.utc(this.state.beginning, 'YYYY-MM-DD', true);
      if(this.state.beginning === undefined) {
        return current;
      }
      return current.isAfter(validFrom);
    },

    handleResetFilters: function(event) {
      event.preventDefault();
      this.setState(cleanedFiltersObject(this.props.appointmentsFilter));
    },

    render: function () {
      return (
        <div className='select'>
          <div className="select__search">
              <Select ref="stateSelect"
                      options={this.props.specialitiesOptions}
                      optionRenderer={renderOption.bind(this)}
                      value={this.state.specialityId}
                      onChange={setSelectValueToState.bind(this, 'specialityId')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Especialidad"/>

              <Select ref="stateSelect"
                      options={this.props.optionsDoctors}
                      optionRenderer={renderOption.bind(this)}
                      value={this.state.doctorprofileId}
                      onChange={setSelectValueToState.bind(this, 'doctorprofileId')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Medico"/>

              <Select ref="stateSelect"
                      asyncOptions={getAsyncSearchResults.bind(this, '/api/findPatientByName?input='
      , 'patientFound')}
                      value={this.state.patient}
                      onChange={setSelectValueToState.bind(this, 'patient')}
                      noResultsText="No result found"
                      clearAllText="Clear value"
                      searchingText="searching text"
                      searchPromptText="Comece a digitar para pesquisar"
                      placeholder="Paciente"
                      cacheAsyncResults={true}/>

              <Select ref="stateSelect"
                      asyncOptions={getAsyncSearchResults.bind(this, '/api/findPatientPhone?input=', 'phoneFound')}
                      value={this.state.phone}
                      onChange={setSelectValueToState.bind(this, 'phone')}
                      noResultsText="No result found"
                      clearAllText="Clear value"
                      searchingText="searching text"
                      searchPromptText="Comece a digitar para pesquisar"
                      placeholder="Telefone"
                      cacheAsyncResults={true}/>

              <Select ref="stateSelect"
                      options={this.state.appointmentStateOptions}
                      optionRenderer={renderOption.bind(this)}
                      value={this.state.appointmentState}
                      onChange={setSelectValueToState.bind(this, 'appointmentState')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Estado"/>

              <Select ref="stateSelect"
                      options={this.state.orderOptions}
                      optionRenderer={renderOption.bind(this)}
                      value={this.state.orderBy}
                      onChange={setSelectValueToState.bind(this, 'orderBy')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Ordenar por"/>
          </div>
          <div className="select__period">
            <span className="select__period-label">Escolha o período</span>
            <Datetime onChange={setSelectValueToState.bind(this, 'beginning')}
                      isValidDate={this.validDatesFrom}
                      timeFormat={false} value={this.state.beginning}
                      locale="pt-pt"
                      input={true}
                      closeOnSelect={true}/>

            <Datetime onChange={setSelectValueToState.bind(this, 'end')}
                      isValidDate={this.validDatesTo}
                      timeFormat={false} value={this.state.end}
                      locale="pt-pt"
                      input={true}
                      closeOnSelect={true}/>
          </div>
          {this.state.filterCounter == 0 ? '' : <ResetFiltersButton handleResetFilters={this.handleResetFilters}/>}
        </div>
      )
    }
});

module.exports = SearchAppointmentsLine;
