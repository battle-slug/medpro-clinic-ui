var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
import{formUrl, setValueToState, loadDataFromServer, renderValue} from './Utils.js'
import {setReviews, setReviewsFilter} from './Actions.js'

var SearchReviewsLine = React.createClass({

  getInitialState: function() {
      return {
          searchable: true,
          doctorprofileId: this.props.reviewsFilter.doctorprofileId,
          orderBy: this.props.reviewsFilter.orderBy,
          beginning: this.props.reviewsFilter.beginning,
          end: this.props.reviewsFilter.end,

          orderOptions: [
            {value: 'date', label: 'by date'},
            {value: 'doctor', label: 'by doctor'}
          ]
      };
  },

  componentWillUnmount: function () {
      this.props.dispatch(setReviewsFilter({
          doctorprofileId: this.state.doctorprofileId,
          orderBy: this.state.orderBy,
          beginning: this.state.beginning,
          end: this.state.end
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
      }
  },


  render: function () {
    return (
      <div>
        <div className="select__search">
          <Select ref="stateSelect"
                  options={this.props.optionsDoctors}
                  onChange={setValueToState.bind(this, 'doctorprofileId')}
                  value={this.state.doctorprofileId}
                  valueRenderer={renderValue.bind(this)}
                  searchable={this.state.searchable}
                  placeholder="Enter doctor name"/>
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
      </div>
    )
  }
});

module.exports = SearchReviewsLine;
