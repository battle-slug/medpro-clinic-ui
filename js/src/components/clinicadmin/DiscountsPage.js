var React = require('react');
var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var moment = require('moment');
var connect = require('react-redux').connect;

import Tabs from './Tabs.js';
import SearchDiscountsLine from './SearchDiscountsLine.js';
import AddDiscountClinicButton from './AddDiscountClinicButton.js';
import DiscountsList from './DiscountsList.js';
import DiscountExpanded from './DiscountExpanded.js';
import PageList from './PageList.js';
import Footer from './Footer.js';

import {discountsDispatcher} from './dispatchers.js';
import {mapStateToProps} from './mapstatetoprops.js';

import {setNewDiscount} from './Actions.js';

var DiscountsPageContainer = React.createClass({

    getInitialState: function() {
      return {
        hideDiscountForm: true,
      }
    },

    loadDiscountsFromServer: function(callback1) {
      $.ajax({
        url: '/api/clinic_administration/discounts',
        dataType: 'json',
        cache: false,
        success: function (data) {
          callback1(data);
        }.bind(this),
        error: function (xhr, status, err) {
          // console.error(this.props.url, status, err.toString());
        }.bind(this)
      });
    },

    componentDidMount: function() {
      this.loadDiscountsFromServer(discountsDispatcher.bind(null, this.props));
    },

    handleAddDiscountClick: function() {
      var newState = !this.state.hideDiscountForm;
      this.setState({
        hideDiscountForm: newState
      });
      this.props.dispatch(setNewDiscount(this.cleanedObject(this.props.newDiscount)));
    },

    cleanedObject: function(object) {
      var discountObject = JSON.parse(JSON.stringify(object));
      for (var key in discountObject) {
        if(key === 'specialities') {
          discountObject[key] = [];
        } else {
          discountObject[key] = undefined;
        }
      };
      return discountObject;
    },

    render: function() {
      // console.log('this.props.newDiscount Discount Page', this.props.newDiscount);
      return (
        <div className='container container--admin'>
          <Tabs history={this.context.history} {...this.props}/>
          <section className='main'>
            <section className='main__header'>
                <a href='/' className='logo'></a>
                <SearchDiscountsLine discounts={this.props.discounts}
                                     discountsFilter={this.props.discountsFilter}
                                     dispatch={this.props.dispatch}
                                     specialitiesOptions={this.props.specialitiesOptions}/>
            </section>
            <section className='main__content'>
                {this.state.hideDiscountForm ?
                  <AddDiscountClinicButton handleAddDiscountClick={this.handleAddDiscountClick}/> :
                  <DiscountExpanded handleEditDiscount={this.handleAddDiscountClick}
                                    data={this.props.newDiscount}
                                    discounts={this.props.discounts}
                                    cleanedObject={this.cleanedObject}
                                    wrongFields={this.props.wrongFieldsInNewDiscount}
                                    specialitiesOptions={this.props.specialitiesOptions}
                                    dispatch={this.props.dispatch}
                                    isEditModule={false}/>}
                <DiscountsList {...this.props}
                                cleanedObject={this.cleanedObject}/>
                <PageList maxPage={this.props.discounts.maxPage}
                          currentPage={this.props.discounts.currentPage}
                          queryParams={this.props.discounts.queryParams}
                          pathname={'/clinic_administration/discounts'}/>
            </section>
          </section>
          <Footer/>
        </div>
      )
    }
});

var DiscountsPage = connect(mapStateToProps)(DiscountsPageContainer);

module.exports = DiscountsPage;
