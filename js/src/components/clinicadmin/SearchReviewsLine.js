var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');
import{formUrl, setSelectValueToState, loadDataFromServer, renderValue, cleanedFiltersObject} from './utils.js'
import {setReviews, setReviewsFilter} from './Actions.js'

import ResetFiltersButton from './ResetFiltersButton.js';

var SearchReviewsLine = React.createClass({

  getInitialState: function() {
    return {
      searchable: true,
      doctorprofileId: this.props.reviewsFilter.doctorprofileId,
      orderBy: this.props.reviewsFilter.orderBy,
      beginning: this.props.reviewsFilter.beginning,
      end: this.props.reviewsFilter.end,
      filterCounter: this.props.reviewsFilter.filterCounter == undefined ? 0 : this.props.reviewsFilter.filterCounter,

      orderOptions: [
        {value: 'date', label: 'by date'},
        {value: 'doctor', label: 'by doctor'}
      ]
    };
  },

  // componentWillUnmount: function () {
  //   this.props.dispatch(setReviewsFilter({
  //       doctorprofileId: this.state.doctorprofileId,
  //       orderBy: this.state.orderBy,
  //       beginning: this.state.beginning,
  //       end: this.state.end
  //   }));
  // },

  saveFiltersInState: function() {
    this.props.dispatch(setReviewsFilter({
        doctorprofileId: this.state.doctorprofileId,
        orderBy: this.state.orderBy,
        beginning: this.state.beginning,
        end: this.state.end,
        filterCounter: this.state.filterCounter
    }));
  },

  componentDidUpdate: function (prevProps, prevState) {
    if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
      var url = formUrl('/api/clinic_administration/reviews', [
          {
              name: 'doctorprofileId',
              value: this.state.doctorprofileId
          },
          {
              name: 'orderBy',
              value: this.state.orderBy
          },
          {
              name: 'beginning', value: this.state.beginning == undefined ? undefined :
                  this.state.beginning.format("YYYY-MM-DD")
          },
          {
              name: 'end',
              value: this.state.end == undefined ? undefined : this.state.end.format("YYYY-MM-DD")
          }
      ]);
      loadDataFromServer(url, this.props.dispatch, setReviews);
      this.saveFiltersInState();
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
    this.setState(cleanedFiltersObject(this.props.reviewsFilter));
  },

  render: function () {
    return (
      <div className="select">
        <div className="select__search">
          <Select ref="stateSelect"
                  options={this.props.optionsDoctors}
                  onChange={setSelectValueToState.bind(this, 'doctorprofileId')}
                  value={this.state.doctorprofileId}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="Enter doctor name"/>
          <Select ref="stateSelect"
                  options={this.state.orderOptions}
                  onChange={setSelectValueToState.bind(this, 'orderBy')}
                  value={this.state.orderBy}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="Order by"/>
        </div>
        <div className="select__period">
          <span className="select__period-label">Escolha o período</span>
          <Datetime onChange={setSelectValueToState.bind(this, 'beginning')}
                    timeFormat={false}
                    value={this.state.beginning}
                    isValidDate={this.validDatesFrom}
                    input={true}
                    closeOnSelect={true}
                    locale="pt-pt"/>
          <Datetime onChange={setSelectValueToState.bind(this, 'end')}
                    timeFormat={false}
                    value={this.state.end}
                    isValidDate={this.validDatesTo}
                    input={true}
                    closeOnSelect={true}
                    locale="pt-pt"/>
        </div>
        {this.state.filterCounter == 0 ? '' : <ResetFiltersButton handleResetFilters={this.handleResetFilters}/>}
      </div>
    )
  }
});

module.exports = SearchReviewsLine;
