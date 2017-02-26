var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

import{formUrl, setValueToState, loadDataFromServer, renderValue} from './Utils.js'
import{setDiscounts, setDiscountsFilter} from './Actions.js'

var SearchDiscountsLine = React.createClass({

  getInitialState: function() {
    return {
      searchable: true,
      specialityId: this.props.discountsFilter.specialityId,
      discountState: this.props.discountsFilter.discountState,
      orderBy: this.props.discountsFilter.orderBy,
      beginning: this.props.discountsFilter.beginning,
      end: this.props.discountsFilter.end,
      discountStateOptions: [
        {value: 'ACTIVE', label: 'Active'},
        {value: 'INACTIVE', label: 'Inactive'}
      ],
      orderOptions: [
        {value: 'date', label: 'by date'},
        {value: 'speciality', label: 'by speciality'}
      ]
    }
  },

  componentWillUnmount: function() {
    this.props.dispatch(setDiscountsFilter({
      specialityId: this.state.specialityId,
      state: this.state.discountState,
      orderBy: this.state.orderBy,
      beginning: this.state.beginning,
      end: this.state.end
    }))
  },

  componentDidUpdate: function(prevProps, prevState) {
    if (JSON.stringify(prevState) != JSON.stringify(this.state)) {
      var url = formUrl('/api/clinic_administration/discounts', [
        {
          name: 'specialityId',
          value: this.state.specialityId
        },
        {
          name: 'discountState',
          value: this.state.discountState
        },
        {
          name: 'orderBy',
          value: this.state.orderBy
        },
        {
          name: 'beginning',
          value: this.state.beginning == undefined ? undefined :
                 this.state.beginning.format("YYYY-MM-DD")
        },
        {
          name: 'end',
          value: this.state.end == undefined ? undefined :
                 this.state.end.format("YYYY-MM-DD")
        }
      ]);
      loadDataFromServer(url, this.props.dispatch, setDiscounts);
      console.log('state', this.state.discountState);
    }
  },

  handleResetFilters: function(event) {
    event.preventDefault();
    console.log('click me, baby, one more time');
    this.setState({
      specialityId: undefined,
      discountState: undefined,
      orderBy: undefined,
      beginning: undefined,
      end: undefined
    });
  },

  render: function() {
    return (
      <div className="select">
        <div className="select__search">
          <Select ref="stateSelect"
                  options={this.props.specialitiesOptions}
                  onChange={setValueToState.bind(this, 'specialityId')}
                  value={this.state.specialityId}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="Enter speciality"/>

          <Select ref="stateSelect"
                  options={this.state.discountStateOptions}
                  onChange={setValueToState.bind(this, 'discountState')}
                  value={this.state.discountState}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="State"/>

          <Select ref="stateSelect"
                  options={this.state.orderOptions}
                  onChange={setValueToState.bind(this, 'orderBy')}
                  value={this.state.orderBy}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="Order by"/>
        </div>
        <div className="select__period">
          <span className="select__period-label">Choose period</span>
          <Datetime onChange={setValueToState.bind(this, 'beginning')}
                    timeFormat={false}
                    value={this.state.beginning}
                    input={true}
                    closeOnSelect={true}
                    locale="pt-pt"/>
          <Datetime onChange={setValueToState.bind(this, 'end')}
                    timeFormat={false}
                    value={this.state.end}
                    input={true}
                    closeOnSelect={true}
                    locale="pt-pt"/>
        </div>
        <button type="button" className="cancel" onClick={this.handleResetFilters}>
          <i className="fa fa-close" aria-hidden="true"></i>
          <span>Reset filters</span>
        </button>
      </div>
    )
  }
});

module.exports = SearchDiscountsLine;
