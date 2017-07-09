var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');

import{formUrl, setSelectValueToState, loadDataFromServer, renderValue, cleanedFiltersObject} from './utils.js'
import{setDiscounts, setDiscountsFilter} from './Actions.js'

import ResetFiltersButton from './ResetFiltersButton.js'

var SearchDiscountsLine = React.createClass({

  getInitialState: function() {
    return {
      searchable: true,
      specialityId: this.props.discountsFilter.specialityId,
      orderBy: this.props.discountsFilter.orderBy,
      beginning: this.props.discountsFilter.beginning,
      end: this.props.discountsFilter.end,
      filterCounter: this.props.discountsFilter.filterCounter == undefined ? 0 : this.props.discountsFilter.filterCounter,

      orderOptions: [
        {value: 'validToAsc', label: 'válido até à data, por ordem ascendente'},
        {value: 'validToDesc', label: 'válido até à data, por ordem decrescente'}
      ]
    }
  },

  saveFiltersInState: function() {
    this.props.dispatch(setDiscountsFilter({
      specialityId: this.state.specialityId,
      orderBy: this.state.orderBy,
      beginning: this.state.beginning,
      end: this.state.end,
      filterCounter: this.state.filterCounter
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
    this.setState(cleanedFiltersObject(this.props.discountsFilter));
  },

  render: function() {
    // console.log('filterValue discount filter', filterValue);
    return (
      <div className='select'>
        <div className='select__search'>
          <Select ref='stateSelect'
                  options={this.props.specialitiesOptions}
                  onChange={setSelectValueToState.bind(this, 'specialityId')}
                  value={this.state.specialityId}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder='Especialidad'/>

          <Select ref='stateSelect'
                  options={this.state.orderOptions}
                  onChange={setSelectValueToState.bind(this, 'orderBy')}
                  value={this.state.orderBy}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder='Ordenar por'/>
        </div>
        <div className='select__period'>
          <span className='select__period-label'>Escolha o período</span>
          <Datetime onChange={setSelectValueToState.bind(this, 'beginning')}
                    timeFormat={false}
                    value={this.state.beginning}
                    isValidDate={this.validDatesFrom}
                    input={true}
                    closeOnSelect={true}
                    locale='pt-pt'/>
          <Datetime onChange={setSelectValueToState.bind(this, 'end')}
                    timeFormat={false}
                    value={this.state.end}
                    isValidDate={this.validDatesTo}
                    input={true}
                    closeOnSelect={true}
                    locale='pt-pt'/>
        </div>
        {this.state.filterCounter == 0 ? '' : <ResetFiltersButton handleResetFilters={this.handleResetFilters}/>}
      </div>
    )
  }
});

module.exports = SearchDiscountsLine;
