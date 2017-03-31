var React = require('react');
var Select = require('react-select');
import {setStoreDoctorsState, setMyDocsCreator} from './Actions.js'
import{formUrl, loadDataFromServer, renderValue, setSelectValueToState, cleanedFiltersObject} from './utils.js'

import ResetFiltersButton from './ResetFiltersButton.js'

var SearchDoctorLine = React.createClass({

    propTypes: {
      label: React.PropTypes.string,
      searchable: React.PropTypes.bool,
    },

    getInitialState: function() {
      return {
        searchable: true,
        speciality_id: this.props.doctorsState.speciality_id,
        doctorprofile_id: this.props.doctorsState.doctorprofile_id,
        showInSearch: this.props.doctorsState.showInSearch,
        kids: this.props.doctorsState.kids,
        home: this.props.doctorsState.home,
        orderBy: this.props.doctorsState.orderBy,
        filterCounter: this.props.doctorsState.filterCounter == undefined ? 0 : this.props.doctorsState.filterCounter,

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

    // componentWillUnmount: function () {
    //     this.props.dispatch(setStoreDoctorsState({
    //         speciality_id: this.state.speciality_id,
    //         doctorprofile_id: this.state.doctorprofile_id,
    //         showInSearch: this.state.showInSearch,
    //         kids: this.state.kids,
    //         home: this.state.home,
    //         orderBy: this.state.orderBy
    //     }))
    // },

    saveFiltersInState: function() {
      this.props.dispatch(setStoreDoctorsState({
          speciality_id: this.state.speciality_id,
          doctorprofile_id: this.state.doctorprofile_id,
          showInSearch: this.state.showInSearch,
          kids: this.state.kids,
          home: this.state.home,
          orderBy: this.state.orderBy,
          filterCounter: this.state.filterCounter
      }));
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
        // this.loadMyDocsFromServer(url);
        loadDataFromServer(url, this.props.dispatch, setMyDocsCreator);
        this.saveFiltersInState();
      }
    },

    // getSpecName: function (specId) {
    //   for (var i = 0; i < this.props.optionsSpec.length; i++) {
    //     if (this.props.optionsSpec[i].value == specId) {
    //         return this.props.optionsSpec[i].label
    //     }
    //   }
    // },

    handleResetFilters: function(event) {
      event.preventDefault();
      this.setState(cleanedFiltersObject(this.props.doctorsState));
    },

    render: function () {
      return (
        <div className="select">
          <div className="select__search">
              <Select ref="stateSelect"
                      options={this.props.specialitiesOptions}
                      optionRenderer={this.renderOption}
                      value={this.state.speciality_id}
                      onChange={setSelectValueToState.bind(this, 'speciality_id')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Speciality"/>
              <Select ref="stateSelect"
                      options={this.props.optionsDoctors}
                      optionRenderer={this.renderOption}
                      value={this.state.doctorprofile_id}
                      onChange={setSelectValueToState.bind(this, 'doctorprofile_id')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Name"/>
              <Select ref="stateSelect"
                      options={this.state.showedInSearchOptions}
                      optionRenderer={this.renderOption}
                      value={this.state.showInSearch}
                      onChange={setSelectValueToState.bind(this, 'showInSearch')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Showed in search"/>
              <Select ref="stateSelect"
                      options={this.state.kidsOptions}
                      optionRenderer={this.renderOption}
                      value={this.state.kids}
                      onChange={setSelectValueToState.bind(this, 'kids')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Para criancas"/>
              <Select ref="stateSelect"
                      options={this.state.homeOptions}
                      optionRenderer={this.renderOption}
                      value={this.state.home}
                      onChange={setSelectValueToState.bind(this, 'home')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Para domicilio"/>
              <Select ref="stateSelect"
                      options={this.state.orderOptions}
                      optionRenderer={this.renderOption}
                      value={this.state.orderBy}
                      onChange={setSelectValueToState.bind(this, 'orderBy')}
                      valueRenderer={renderValue.bind(this)}
                      searchable={this.state.searchable}
                      placeholder="Order by"/>
          </div>
          <div className="select__period"></div>
          {this.state.filterCounter == 0 ? '' : <ResetFiltersButton handleResetFilters={this.handleResetFilters}/>}
        </div>
      )
    }
});


module.exports = SearchDoctorLine;
