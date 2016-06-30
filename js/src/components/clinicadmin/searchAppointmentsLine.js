var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {} from './actions.js'
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');
import{formUrl, setValueToState, renderOption, renderValue, loadDataFromServer} from './utils.js'
import {setAppointmentsFilter, setAppointments} from './actions.js'

var HeaderWithSearchAppointmentsLine = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    getInitialState()
    {
        return {
            searchable: true,
            speciality_id: this.props.appointmentsFilter.speciality_id,
            doctor_id: this.props.appointmentsFilter.doctor_id,
            patient_id: this.props.appointmentsFilter.patient_id,
            phone: this.props.appointmentsFilter.phone,
            came: this.props.appointmentsFilter.came,
            orderBy: this.props.appointmentsFilter.orderBy,
            beginning: this.props.appointmentsFilter.beginning,
            end: this.props.appointmentsFilter.end,
            patientCame: [
                {value: 'true', label: 'yes'},
                {value: 'false', label: 'no'},
            ],
            orderOptions: [
                {value: 'date', label: 'by date'},
                {value: 'doctor', label: 'by doctor'},
                {value: 'patient', label: 'by patient'},
                {value: 'phone', label: 'by phone'},
                {value: 'speciality', label: 'by speciality'}
            ]
        };
    },

    componentWillUnmount: function () {
        this.props.dispatch(setAppointmentsFilter({
            speciality_id: this.state.speciality_id,
            doctor_id: this.state.doctor_id,
            patient_id: this.state.patient_id,
            phone: this.state.phone,
            came: this.state.came,
            orderBy: this.state.orderBy,
            beginning: this.state.beginning,
            end: this.state.end
        }))
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = formUrl('/api/myappointments/', [
                {
                    name: 'speciality_id',
                    value: this.state.speciality_id
                },
                {
                    name: 'doctor_id',
                    value: this.state.doctor_id
                },
                {
                    name: 'patient_id',
                    value: this.state.kids
                },
                {
                    name: 'phone',
                    value: this.state.home
                },
                {
                    name: 'state',
                    value: this.state.showInSearch
                },
                {
                    name: 'orderBy',
                    value: this.state.orderBy
                },
                {
                    name: 'beginning',
                    value: this.state.beginning == undefined?undefined:this.state.beginning.format("DD-MM-YYYY")
                },
                {
                    name: 'end',
                    value: this.state.end == undefined?undefined:this.state.end.format("DD-MM-YYYY")
                }
            ]);
            loadDataFromServer(url, this.props.dispatch, setAppointments);
        }
    },



    render: function () {
        return (
            <section className="main-header">
                <a href="#" className="logo-admin"></a>

                <div className="select-search">

                    <Select ref="stateSelect"
                            options={this.props.optionsSpec}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.speciality_id}
                            onChange={setValueToState.bind(this, 'speciality_id')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="especialidad"/>


                    <Select ref="stateSelect"
                            options={this.props.optionsDoctors}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.doctor_id}
                            onChange={setValueToState.bind(this, 'doctor_id')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="medico"/>


                    <Select ref="stateSelect"
                            options={this.state.showedInSearchOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.showInSearch}
                            onChange={setValueToState.bind(this, 'patient_id')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="client"/>

                    <Select ref="stateSelect"
                            options={this.state.kidsOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.kids}
                            onChange={setValueToState.bind(this, 'phone')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="client phone"/>

                    <Select ref="stateSelect"
                            options={this.state.showedInSearchOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.showInSearch}
                            onChange={setValueToState.bind(this, 'came')}
                            valueRenderer={renderValue.bind(this)}
                            searchable={this.state.searchable}
                            placeholder="came"/>

                    <Select ref="stateSelect"
                            options={this.state.kidsOptions}
                            optionRenderer={renderOption.bind(this)}
                            value={this.state.kids}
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