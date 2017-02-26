var React = require('react');
var moment = require('moment');

import DiscountExpanded from './DiscountExpanded.js';

var DiscountsItemContainer = React.createClass({

  render: function() {
    var headerStyle = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }

    var discountDateValidTo = moment(this.props.data.validTo, "DD/MM/YYYY").date();
    var discountMonthValidTo = moment.months()[moment(this.props.data.validTo, "DD/MM/YYYY").month()];
    var discountYearValidTo = moment(this.props.data.validTo, "DD/MM/YYYY").year();

    return (
      <li className="promotion__item">
        <div className="promotion__header">
          <h2 className="promotion__title" style={headerStyle}>
            <span style={{ maxWidth: '90%' }}>{this.props.data.title}</span>
            <a className="edit" onClick={this.props.handleEditDiscount} style={{ textTransform: 'capitalize' }}>
              <i className="fa fa-pencil" aria-hidden="true"></i>
              <span>Editar</span>
            </a>
          </h2>
          <div className="promotion__specs">
            {this.props.data.speciality}
          </div>
        </div>
        <div className="promotion__block">
          <div className="promotion__valid">
            <span className="promotion__valid-text">valido até</span>
            <span className="promotion__valid-text promotion__valid-text--date">{discountDateValidTo}</span>
            <span className="promotion__valid-text">de {discountMonthValidTo} de {discountYearValidTo}</span>
          </div>
          <div className="promotion__banner">
            <img src={this.props.data.image} alt={this.props.data.title} width="520" height="150"/>
          </div>
        </div>
        <p className="promotion__describe">
          {this.props.data.text}
        </p>
      </li>
    )
  }
});

var DiscountsItem = React.createClass({
    getInitialState: function() {
      return {
        hideDiscountExpanded: true,
        editFormData: {}
      }
    },

    handleEditDiscount: function() {
      if(this.state.hideDiscountExpanded) {
        for (var i = 0; i < this.props.discounts.resultSet.length; i++) {
          if (this.props.data.id === this.props.discounts.resultSet[i].id) {
            var tempData = JSON.parse(JSON.stringify(this.props.discounts.resultSet[i]));
            break;
          }
        };
        this.setState({
          hideDiscountExpanded: false,
          editFormData: tempData
        });
      }
      else {
        this.setState({
          hideDiscountExpanded: true,
          editFormData: {}
        });
      }
    },

    render: function() {
        return (
          this.state.hideDiscountExpanded ?
          <DiscountsItemContainer {...this.props} handleEditDiscount={this.handleEditDiscount}/> :
          <DiscountExpanded data={this.state.editFormData} {...this.props} handleEditDiscount={this.handleEditDiscount}/>
        )
    }
});

module.exports = DiscountsItem;
