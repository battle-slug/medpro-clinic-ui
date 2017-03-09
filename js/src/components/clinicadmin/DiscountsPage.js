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
          console.error(this.props.url, status, err.toString());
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
    },

    render: function() {

      return (
        <div className='container container--admin'>
          <Tabs history={this.context.history} {...this.props}/>
          <section className='main'>
            <section className='main__header'>
                <a href='/' className='logo'></a>
                <SearchDiscountsLine {...this.props}/>
            </section>
            <section className='main__content'>
                {this.state.hideDiscountForm ?
                  <AddDiscountClinicButton handleAddDiscountClick={this.handleAddDiscountClick}/> :
                  <DiscountExpanded handleEditDiscount={this.handleAddDiscountClick}
                                    data = {this.props.newDiscount}
                                    {...this.props}
                                    wrongFieldsInDiscount={this.props.wrongFieldsInNewDiscount}
                                    isEditModule={false}/>}
                <DiscountsList {...this.props}/>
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
