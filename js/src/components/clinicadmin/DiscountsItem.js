var React = require('react');
var moment = require('moment');

import DiscountExpanded from './DiscountExpanded.js';
import {setEditDiscount} from './Actions.js';
import {showMessage, hideMessage, showSpinner, hideSpinner} from './Utils.js';
import {USER_PIC_PATH} from './EnvVariables.js';

var DiscountsItemContainer = React.createClass({

  render: function() {
    var headerStyle = {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    }

    var discountDateValidTo = moment(this.props.data.validTo, 'YYYY-MM-DD').date();
    var discountMonthValidTo = moment.months()[moment(this.props.data.validTo, 'YYYY-MM-DD').month()];
    var discountYearValidTo = moment(this.props.data.validTo, 'YYYY-MM-DD').year();

    return (
      <li className='promotion__item'>
        <div className='promotion__header'>
          <h2 className='promotion__title' style={headerStyle}>
            <span style={{ maxWidth: '90%' }}>{this.props.data.title}</span>
            <a className='edit' onClick={this.props.handleEditDiscount} style={{ textTransform: 'capitalize' }}>
              <i className='fa fa-pencil' aria-hidden='true'></i>
              <span>Editar</span>
            </a>
          </h2>
          <div className='promotion__specs'>
            {this.props.data.specialitiesInString}
          </div>
        </div>
        <div className='promotion__block'>
          <div className='promotion__valid'>
            <span className='promotion__valid-text'>valido até</span>
            <span className='promotion__valid-text promotion__valid-text--date'>{discountDateValidTo}</span>
            <span className='promotion__valid-text'>de {discountMonthValidTo} de {discountYearValidTo}</span>
          </div>
          <div className='promotion__banner'>
            {this.props.data.image === undefined ? <span className='no-image'><i className='fa fa-camera' aria-hidden='true'></i></span> :
            <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.title} width='520' height='150'/>}
          </div>
        </div>
        <p className='promotion__describe'>
          {this.props.data.text}
        </p>
      </li>
    )
  }
});

var DiscountsItem = React.createClass({
    getInitialState: function() {
      return {
        hideDiscountExpanded: true
      }
    },

    getDiscountProfileDetails: function () {
      showSpinner();
      $.ajax({
        url: '/api/clinic_administration/getDiscount?id=' + this.props.data.id,
          type: 'GET',
        dataType: 'json',
        cache: false,
        success: function (data) {
          this.props.dispatch(setEditDiscount(data));
          hideSpinner();
        }.bind(this),
        error: function (xhr, status, err) {
          hideSpinner();
          console.error(this.props.url, status, err);
        }.bind(this)
      });
    },

    handleEditDiscount: function() {
      // console.log('this.props.editDiscount', this.props.editDiscount);
      var newState = !this.state.hideDiscountExpanded;
      if (this.props.data.id === this.props.editDiscount.id) {
        this.props.dispatch(setEditDiscount(this.props.cleanedObject(this.props.data)));
      } else {
        // this.props.dispatch(setEditDiscount(this.props.data));
        this.getDiscountProfileDetails();
        document.getElementById('confirm-button').addEventListener('click', this.handleDeleteClick.bind(this, this.props.data.id));
      }
      this.setState({
        hideDiscountExpanded: newState
      });
    },

    removeDeletedFromList: function (id) {
      var tempDiscounts = (JSON.parse(JSON.stringify(this.props.discounts)));
      for (var i = tempDiscounts.resultSet.length - 1; i >= 0; i--) {
        if (tempDiscounts[i].id == id) {
          tempDiscounts.splice(i, 1);
          break;
        }
      }
      this.props.dispatch(setDiscounts(this.props.discounts));
    },

    handleDeleteClick: function (id) {
      showSpinner();
      var tokenValue = $("meta[name='_csrf']").attr('content');
      $.ajax({
        url: '/api/clinic_administration/deleteDiscount?id=' + id,
        dataType: 'json',
        headers: {
            'Accept': 'application/json', 'X-CSRF-TOKEN': tokenValue
        },
        type: 'DELETE',
        cache: false,
        success: function (data) {
          hideSpinner();
          hideMessage('confirm');
          this.props.dispatch(setEditDiscount({
            title: '',
            validTo: '',
            specialities: [],
            text: '',
            image: ''
          }));
          this.removeDeletedFromList(id);
        }.bind(this),
        error: function (xhr, status, err) {
          hideSpinner();
          hideMessage('confirm');
          showMessage('fail', 'Failed to delete the discount', 'Try again later');
          this.setState({
            deletedError: true, justDeleted: true, deletedMessages: err
          });
          // console.error(this.props.url, status, err.toString());
        }.bind(this)
      });
    },

    render: function() {
      return (
        this.state.hideDiscountExpanded ?
        <DiscountsItemContainer {...this.props}
                                handleEditDiscount={this.handleEditDiscount}/> :
        <DiscountExpanded data={this.props.editDiscount}
                          discounts={this.props.discounts}
                          wrongFields={this.props.wrongFields}
                          specialitiesOptions={this.props.specialitiesOptions}
                          dispatch={this.props.dispatch}
                          isEditModule={true}
                          handleEditDiscount={this.handleEditDiscount}/>
      )
    }
});

module.exports = DiscountsItem;
