var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');

import{formUrl, setValueToState, loadDataFromServer, renderValue} from './utils.js'
import{setDiscounts, setDiscountsFilter} from './Actions.js'

var ResetFiltersButton = React.createClass({
  render: function() {
    return (
      <button type='button' className='cancel' id='reset-filters' onClick={this.props.handleResetFilters}>
        <i className='fa fa-close' aria-hidden='true'></i>
        <span>Reset filters</span>
      </button>
    )
  }
});

var SearchDiscountsLine = React.createClass({

  getInitialState: function() {
    return {
      searchable: true,
      specialityId: this.props.discountsFilter.specialityId,
      orderBy: this.props.discountsFilter.orderBy,
      beginning: this.props.discountsFilter.beginning,
      end: this.props.discountsFilter.end,
      orderOptions: [
        {value: 'validToAsc', label: 'valid to date ascending order'},
        {value: 'validToDesc', label: 'valid to date descending order'}
      ]
    }
  },

  saveFiltersInState: function() {
    this.props.dispatch(setDiscountsFilter({
      specialityId: this.state.specialityId,
      orderBy: this.state.orderBy,
      beginning: this.state.beginning,
      end: this.state.end
    }));
  },

  componentDidUpdate: function(prevProps, prevState) {
    if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
      var url = formUrl('/api/clinic_administration/discounts', [
        {
          name: 'specialityId',
          value: this.state.specialityId
        },
        {
          name: 'orderBy',
          value: this.state.orderBy
        },
        {
          name: 'beginning',
          value: this.state.beginning == undefined ? undefined :
                 this.state.beginning.format('YYYY-MM-DD')
        },
        {
          name: 'end',
          value: this.state.end == undefined ? undefined :
                 this.state.end.format('YYYY-MM-DD')
        }
      ]);
      loadDataFromServer(url, this.props.dispatch, setDiscounts);
      this.saveFiltersInState();
    }
  },

  // For valid intervals in the select
  validDatesFrom: function(current) {
    var validTo = moment.utc(this.state.end, 'DD/MM/YYYY', true);
    if(this.state.end === undefined) {
      return current;
    }
    // console.log('validDatesFrom defined');
    return current.isBefore(validTo);
  },

  validDatesTo: function(current) {
    var validFrom = moment.utc(this.state.beginning, 'DD/MM/YYYY', true);
    if(this.state.beginning === undefined) {
      return current;
    }
    return current.isAfter(validFrom);
  },

  cleanedFiltersObject: function() {
    var discountObject = JSON.parse(JSON.stringify(this.props.discountsFilter));
    for (var key in discountObject) {
      discountObject[key] = undefined;
    };
    return discountObject;
  },

  keysInObject: function() {
    var discountObject = JSON.parse(JSON.stringify(this.props.discountsFilter));
    var array = [];
    for (var key in discountObject) {
      array.push(discountObject[key]);
    };
    return array;
  },

  discountsFilterEmpty: function() {
    if(this.keysInObject().length === 0) {
      return true;
    } else {
      return false;
    }
  },

  handleResetFilters: function(event) {
    event.preventDefault();
    this.setState(this.cleanedFiltersObject());
  },

  render: function() {
    return (
      <div className='select'>
        <div className='select__search'>
          <Select ref='stateSelect'
                  options={this.props.specialitiesOptions}
                  onChange={setValueToState.bind(this, 'specialityId')}
                  value={this.state.specialityId}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder='Enter speciality'/>

          <Select ref='stateSelect'
                  options={this.state.orderOptions}
                  onChange={setValueToState.bind(this, 'orderBy')}
                  value={this.state.orderBy}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder='Order by'/>
        </div>
        <div className='select__period'>
          <span className='select__period-label'>Choose period</span>
          <Datetime onChange={setValueToState.bind(this, 'beginning')}
                    timeFormat={false}
                    value={this.state.beginning}
                    isValidDate={this.validDatesFrom}
                    input={true}
                    closeOnSelect={true}
                    locale='pt-pt'/>
          <Datetime onChange={setValueToState.bind(this, 'end')}
                    timeFormat={false}
                    value={this.state.end}
                    isValidDate={this.validDatesTo}
                    input={true}
                    closeOnSelect={true}
                    locale='pt-pt'/>
        </div>
        {this.discountsFilterEmpty() ? '' : <ResetFiltersButton handleResetFilters={this.handleResetFilters}/>}
      </div>
    )
  }
});

module.exports = SearchDiscountsLine;
