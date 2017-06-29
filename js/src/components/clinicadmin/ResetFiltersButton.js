var React = require('react');

var ResetFiltersButton = React.createClass({
  render: function() {
    return (
      <button type='button' className='cancel' id='reset-filters' onClick={this.props.handleResetFilters}>
        <i className='fa fa-close' aria-hidden='true'></i>
        <span>Redefinir os filtros</span>
      </button>
    )
  }
});

module.exports = ResetFiltersButton;
