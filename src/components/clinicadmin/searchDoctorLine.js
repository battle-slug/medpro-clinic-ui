var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {setStoreDoctorsState, setMyDocsCreator} from './actions.js'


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
                {value: 'inactive', label: 'not searchable'},
                {value: 'all', label: 'all'}
            ],
            kidsOptions: [
                {value: 'true', label: 'for kids'},
                {value: 'false', label: 'not for kids'},
                {value: 'all', label: 'all'}
            ],
            homeOptions: [
                {value: 'true', label: 'for home'},
                {value: 'false', label: 'not for home'},
                {value: 'all', label: 'all'}
            ],
            orderOptions: [
                {value: 'price', label: 'by price'},
                {value: 'rating', label: 'by rating'},
                {value: 'reviewsNumber', label: 'by reviews'},
                {value: 'firstname', label: 'by first name'},
                {value: 'lastname', label: 'by last name'}
            ],
            speciality_id: this.props.doctorsState.speciality_id,
            doctor_id: this.props.doctorsState.doctor_id,
            showInSearch: this.props.doctorsState.showInSearch,
            kids: this.props.doctorsState.kids,
            home: this.props.doctorsState.home,
            orderBy: this.props.doctorsState.orderBy
        };
    },


    formUrl: function (pathname, parameters) {
        console.log('FormUrl parameters are ', parameters)
        var url = pathname
        for (var i = 0; i < parameters.length; i++) {
            if (parameters[i].value == null || parameters[i].value == undefined || parameters[i].value == '' || parameters[i].value == 'all') {
                continue
            }
            else {
                url = url.indexOf('?') > 0 ? url.concat('&', parameters[i].name, '=', parameters[i].value) : url.concat('?', parameters[i].name, '=', parameters[i].value)
            }
        }
        console.log('FormUrl final url is ', url)
        return url
    },

    renderOption: function (option) {
        return <span style={{ color: option.color }}>{option.label} </span>;
    },

    renderValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },

    updateFilterValue (fieldName, newValue) {
        this.setState({
            [fieldName]: newValue
        });
    },

    componentWillUnmount: function () {
        this.props.dispatch(setStoreDoctorsState({
            speciality_id: this.state.speciality_id,
            doctor_id: this.state.doctor_id,
            showInSearch: this.state.showInSearch,
            kids: this.state.kids,
            home: this.state.home,
            orderBy: this.state.orderBy
        }))
    },

    componentDidUpdate: function (prevProps, prevState) {
        if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
            var url = this.formUrl('/api/mydoctors/', [
                {
                    name: 'speciality_id',
                    value: this.state.speciality_id
                },
                {
                    name: 'doctor_id',
                    value: this.state.doctor_id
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
        return (
            <div className="row2">
                <div id="search-bar" className="brd">
                    <div className="selectbox specs">
                        <Select ref="stateSelect"
                                options={this.props.optionsSpec}
                                optionRenderer={this.renderOption}
                                value={this.state.speciality_id}
                                onChange={this.updateFilterValue.bind(this, 'speciality_id')}
                                valueRenderer={this.renderValue}
                                searchable={this.state.searchable}
                                placeholder="speciality"/>
                    </div>
                    <div className="selectbox">
                        <Select ref="stateSelect"
                                options={this.props.optionsDoctors}
                                optionRenderer={this.renderOption}
                                value={this.state.doctor_id}
                                onChange={this.updateFilterValue.bind(this, 'doctor_id')}
                                valueRenderer={this.renderValue}
                                searchable={this.state.searchable}
                                placeholder="name"/>
                    </div>
                    <div className="selectbox specs">
                        <Select ref="stateSelect"
                                options={this.state.showedInSearchOptions}
                                optionRenderer={this.renderOption}
                                value={this.state.showInSearch}
                                onChange={this.updateFilterValue.bind(this, 'showInSearch')}
                                valueRenderer={this.renderValue}
                                searchable={false}
                                placeholder="showed in search"/>
                    </div>
                    <div className="selectbox specs">
                        <Select ref="stateSelect"
                                options={this.state.kidsOptions}
                                optionRenderer={this.renderOption}
                                value={this.state.kids}
                                onChange={this.updateFilterValue.bind(this, 'kids')}
                                valueRenderer={this.renderValue}
                                searchable={false}
                                placeholder="Para criancas"/>
                    </div>
                    <div className="selectbox specs">
                        <Select ref="stateSelect"
                                options={this.state.homeOptions}
                                optionRenderer={this.renderOption}
                                value={this.state.home}
                                onChange={this.updateFilterValue.bind(this, 'home')}
                                valueRenderer={this.renderValue}
                                searchable={false}
                                placeholder="para domicilio"/>
                    </div>

                    <div className="selectbox specs">
                        <Select ref="stateSelect"
                                options={this.state.orderOptions}
                                optionRenderer={this.renderOption}
                                value={this.state.orderBy}
                                onChange={this.updateFilterValue.bind(this, 'orderBy')}
                                valueRenderer={this.renderValue}
                                searchable={false}
                                placeholder="order by"/>
                    </div>

                </div>
            </div>)
    }
});


module.exports = SearchDoctorLine;