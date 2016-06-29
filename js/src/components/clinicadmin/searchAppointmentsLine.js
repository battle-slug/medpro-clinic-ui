var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {} from './actions.js'
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');

var HeaderWithSearchAppointmentsLine = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    getInitialState()
    {
        return {
            searchable: true,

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


    renderOption: function (option) {
        return <span>{option.label} </span>;
    },

    renderValue: function (option) {
        return <span>{option.label}</span>;
    },

    updateFilterValue (fieldName, newValue) {
        this.setState({
            [fieldName]: newValue
        });
    },

    componentWillUnmount: function () {
        //this.props.dispatch(setStoreDoctorsState({
        //    speciality_id: this.state.speciality_id,
        //    doctor_id: this.state.doctor_id,
        //    showInSearch: this.state.showInSearch,
        //    kids: this.state.kids,
        //    home: this.state.home,
        //    orderBy: this.state.orderBy
        //}))
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = this.formUrl('/api/myappointments/', [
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
                }
            ]);
            this.loadAppointmentsFromServer(url);
        }
    },

    loadAppointmentsFromServer: function (url) {
        $.ajax({
            url: url,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.props.dispatch(setMyDocsCreator(data));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getSpecName: function (specId) {
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value == specId) {
                return this.props.optionsSpec[i].label
            }
        }
    },

    render: function () {
        return (
            <section className="main-header">
                <a href="#" className="logo-admin"></a>

                <div className="select-search">

                    <Select ref="stateSelect"
                            options={this.props.optionsSpec}
                            optionRenderer={this.renderOption}
                            value={this.state.speciality_id}
                            onChange={this.updateFilterValue.bind(this, 'speciality_id')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="speciality"/>


                    <Select ref="stateSelect"
                            options={this.props.optionsDoctors}
                            optionRenderer={this.renderOption}
                            value={this.state.doctor_id}
                            onChange={this.updateFilterValue.bind(this, 'doctor_id')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="name"/>


                    <Select ref="stateSelect"
                            options={this.state.showedInSearchOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.showInSearch}
                            onChange={this.updateFilterValue.bind(this, 'showInSearch')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="showed in search"/>

                    <Select ref="stateSelect"
                            options={this.state.kidsOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.kids}
                            onChange={this.updateFilterValue.bind(this, 'kids')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="Para criancas"/>

                    <Datetime onChange={this.handleVacationStartChange}
                              isValidDate={this.isVacationDateValid}
                              timeFormat={false} value={this.state.startingdate}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>

                    <Datetime onChange={this.handleVacationEndChange}
                              isValidDate={this.isVacationDateValid}
                              timeFormat={false} value={this.state.endingdate}
                              locale="pt-pt"
                              input={true}
                              closeOnSelect={true}/>
                </div>
            </section>
        )
    }
});


module.exports = HeaderWithSearchAppointmentsLine;