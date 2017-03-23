var React = require('react');

var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;

import Tabs from './Tabs.js';
import SearchReviewsLine from './SearchReviewsLine.js';
import ReviewsList from './ReviewsList.js';
import PageList from './PageList.js';
import Footer from './Footer.js';

import {mapStateToProps} from './mapstatetoprops.js';

var ReviewsPageContainer = React.createClass({

    render: function () {
      return (
        <div className="container container--admin">
          <Tabs history={this.context.history} {...this.props}/>

          <section className="main">
            <section className="main__header">
                <a href="#" className="logo"></a>
                <SearchReviewsLine {...this.props}/>
            </section>
            <section className="main__content">
              <ReviewsList reviews={this.props.reviews}
                           dispatch={this.props.dispatch}/>
              <PageList maxPage={this.props.reviews.maxPage}
                        currentPage={this.props.reviews.currentPage}
                        queryParams={this.props.reviews.queryParams}
                        pathname={'/clinic_administration/reviews'}/>
            </section>
          </section>
          <Footer/>
        </div>
      )
    }
});

var ReviewsPage = connect(mapStateToProps)(ReviewsPageContainer);

module.exports = ReviewsPage;
