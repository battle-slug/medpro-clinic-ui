var React = require('react');
var Select = require('react-select');
var Link = require('react-router').Link;
import {locationCreator, currentSpecIdCreator, currentRegIdCreator, specNameCreator, searchTypeCreator, setPromosCreator} from './actions.js'
import {formQuery, formUrl} from './utils.js'

var Tabs = React.createClass({


    handleDoctorTab: function () {
        this.props.dispatch(searchTypeCreator('doctors'))
        var url = formUrl('/search/doctors', [
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'kids',
                value: this.props.kids
            },
            {
                name: 'home',
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            },
        ]);
        this.props.history.pushState(null, url)
    },

    handleClinicTab: function () {
        console.log("handleTabDoctor fired, field");
        var url = formUrl('/search/clinics', [
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'network',
                value: this.props.network
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy == 'price' ? 'rating' : this.props.orderBy
            },
        ])
        this.props.dispatch(searchTypeCreator('clinics'))
        this.props.history.pushState(null, url)
    },

    render: function () {
        return (
            <div className="buttons">
                {this.props.searchType === 'doctors' ? <a className="first current">Doctors</a> :
                    <a className="first" onClick={this.handleDoctorTab}>Doctors</a>}
                {this.props.searchType === 'clinics' ? <a className="other current">Clinics</a> :
                    <a className="other" onClick={this.handleClinicTab}>Clinics</a>}


                <span>Encontre o seu médico ou clínica preferida</span>
                <img src="/resources/images/submenu-close-icon.svg"/>
                <img src="/resources/images/submenu-close-icon.svg"/>
                <img src="/resources/images/submenu-close-icon.svg"/>
                <span>Marque a sua consulta on-line!</span>
            </div>
        )
    }
});

var SearchField = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
    },

    getInitialState()
    {
        return {
            searchable: true,
            selectSpecValue: this.props.specialityId == 'all' ? undefined : this.props.specialityId,
            selectRegValue: this.props.regionId == 'all' ? undefined : this.props.regionId
        };
    },


    renderOption: function (option) {
        return <span style={{ color: option.color }}>{option.label} </span>;
    },


    renderRegValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    renderSpecValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    updateSpecValue (newValue) {

        var tempValue = newValue == "" ? 'all' : newValue

        var specName = this.getSpecName(tempValue)
        this.props.dispatch(currentSpecIdCreator(tempValue))
        this.props.dispatch(specNameCreator(specName))
        if (this.props.searchType == 'clinics') {
            var url = formUrl('/search/clinics', [
                {
                    name: 'speciality',
                    value: tempValue
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'network',
                    value: this.props.network
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        } else if (this.props.searchType == 'doctors') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: tempValue
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'kids',
                    value: this.props.kids
                },
                {
                    name: 'home',
                    value: this.props.home
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        } else {
            var url = formUrl('/promos', [
                {
                    name: 'speciality',
                    value: tempValue
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'page',
                    value: 1
                },
            ])
            this.props.history.pushState(null, url)
        }

        this.setState({
            selectSpecValue: newValue
        });
    },

    updateRegValue (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue
        this.props.dispatch(currentRegIdCreator(tempValue))
        if (this.props.searchType == 'clinics') {
            var url = formUrl('/search/clinics', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: tempValue
                },
                {
                    name: 'network',
                    value: this.props.network
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        } else if (this.props.searchType == 'doctors') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: tempValue
                },
                {
                    name: 'kids',
                    value: this.props.kids
                },
                {
                    name: 'home',
                    value: this.props.home
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.history.pushState(null, url)
        } else {
            var url = formUrl('/promos', [
                {
                    name: 'speciality',
                    value: tempValue
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'page',
                    value: 1
                }
            ])
            this.props.history.pushState(null, url)
        }
        this.setState({
            selectRegValue: newValue
        });
    },

    getSpecName: function (specId) {
        console.log("getSpecName called with id", specId)
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value == specId) {
                console.log("New spec name is ", this.props.optionsSpec[i].label)
                return this.props.optionsSpec[i].label
            }
        }
    },

    handlePromos: function () {
        this.props.dispatch(searchTypeCreator('promos'))
    },


    render: function () {
        var query = this.props.searchType == 'doctors' ? formQuery([
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'kids',
                value: this.props.kids
            },
            {
                name: 'home',
                value: this.props.home
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            },
        ]) : this.props.searchType == 'clinics' ? formQuery([
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'network',
                value: this.props.network
            },
            {
                name: 'page',
                value: 1
            },
            {
                name: 'orderBy',
                value: this.props.orderBy
            }
        ]) : formQuery([{
            name: 'speciality',
            value: this.props.specialityId
        },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'page',
                value: 1
            }]);

        var promoQuery = formQuery([{
            name: 'speciality',
            value: this.props.specialityId
        },
            {
                name: 'region',
                value: this.props.regionId
            },
            {
                name: 'page',
                value: 1
            }]);

        var tabs = this.props.index ? null : <Tabs {...this.props}/>

        return (

            <div id="search">
                <div id="search-container">

                    <Link to="/promos" query={promoQuery} className="promocoes" onClick={this.handlePromos}>Promoções</Link>

                    {tabs}

                    <div id="search-bar">
                        <div className="selectbox specs">
                            <label>Especialidade:&nbsp;</label>
                            <Select ref="stateSelect" autofocus
                                    options={this.props.optionsSpec}
                                    optionRenderer={this.renderOption}
                                    value={this.props.specialityId == 'all' ? undefined : this.props.specialityId}
                                    onChange={this.updateSpecValue}
                                    valueRenderer={this.renderSpecValue}
                                    searchable={this.state.searchable}
                                    placeholder="enter speciality"/>

                        </div>

                        <div className="selectbox location">
                            <label>Localização:&nbsp;</label>
                            <Select ref="stateSelect"
                                    options={this.props.optionsReg}
                                    optionRenderer={this.renderOption}
                                    value={this.state.selectRegValue}
                                    onChange={this.updateRegValue}
                                    valueRenderer={this.renderRegValue}
                                    searchable={this.state.searchable}
                                    placeholder="enter region"/>

                        </div>

                        <Link className="pesquisar"
                              to={`/search/${this.props.searchType}`}
                              query={query}>Pesquisar</Link>

                    </div>
                </div>
            </div>
        );
    }
});

module.exports = SearchField