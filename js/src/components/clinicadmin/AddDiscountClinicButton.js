var React = require('react');

var AddDiscountClinicButton = React.createClass({
    render: function() {
        return (
          <a className="add-edit" onClick={this.props.handleAddDiscountClick}>
            <i className="fa fa-plus" aria-hidden="true"></i>
            <span>Adicionar novo promoção</span>
          </a>
        )
    }
});

module.exports = AddDiscountClinicButton;
