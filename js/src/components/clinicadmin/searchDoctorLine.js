var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {setStoreDoctorsState, setMyDocsCreator} from './actions.js'
import{formUrl} from './utils.js'

var SearchDoctorLine = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    getInitialState()
    {
        return {
            searchable: true,

            showedInSearchOptions: [
                {value: 'active', label: 'searchable'},
                {value: 'inactive', label: 'not searchable'}
            ],
            kidsOptions: [
                {value: 'true', label: 'for kids'},
                {value: 'false', label: 'not for kids'}
            ],
            homeOptions: [
                {value: 'true', label: 'for home'},
                {value: 'false', label: 'not for home'}
            ],
            orderOptions: [
                {value: 'price', label: 'by price'},
                {value: 'rating', label: 'by rating'},
                {value: 'reviewsNumber', label: 'by reviews'},
                {value: 'firstname', label: 'by first name'},
                {value: 'lastname', label: 'by last name'}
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
        this.props.dispatch(setStoreDoctorsState({
            speciality_id: this.state.speciality_id,
            doctorprofile_id: this.state.doctorprofile_id,
            showInSearch: this.state.showInSearch,
            kids: this.state.kids,
            home: this.state.home,
            orderBy: this.state.orderBy
        }))
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = formUrl('/api/clinic_administration/doctors', [
                {
                    name: 'speciality_id',
                    value: this.state.speciality_id
                },
                {
                    name: 'doctorprofile_id',
                    value: this.state.doctorprofile_id
                },
                {
                    name: 'kids',
                    value: this.state.kids
                },
                {
                    name: 'home',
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
            this.loadMyDocsFromServer(url);
        }
    },

    loadMyDocsFromServer: function (url) {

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
        console.log('this.props.optionsDoctors', this.props.optionsDoctors);
        return (

                <div className="select__search">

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
                            value={this.state.doctorprofile_id}
                            onChange={this.updateFilterValue.bind(this, 'doctorprofile_id')}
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

                    <Select ref="stateSelect"
                            options={this.state.homeOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.home}
                            onChange={this.updateFilterValue.bind(this, 'home')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="para domicilio"/>

                    <Select ref="stateSelect"
                            options={this.state.orderOptions}
                            optionRenderer={this.renderOption}
                            value={this.state.orderBy}
                            onChange={this.updateFilterValue.bind(this, 'orderBy')}
                            valueRenderer={this.renderValue}
                            searchable={this.state.searchable}
                            placeholder="order by"/>
                </div>

        )
    }
});


module.exports = SearchDoctorLine;