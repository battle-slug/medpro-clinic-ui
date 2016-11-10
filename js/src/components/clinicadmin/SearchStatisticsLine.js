var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

var SearchStatisticsLine = React.createClass({
  render: function() {
    return(
      <div className="select">
        <div className="select-search">
          <Select/>
          <Select/>
        </div>
        <div className="select-period">
          <span className="select-period__label">Choose period</span>
          <Datetime/>
          <Datetime/>
        </div>
      </div>
    )
  }
});

module.exports = SearchStatisticsLine;
