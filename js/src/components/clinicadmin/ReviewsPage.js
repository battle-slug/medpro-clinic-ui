var React = require('react');

var Router = require('react-router').Router;
var Route = require('react-router').Route;
var Link = require('react-router').Link;
var connect = require('react-redux').connect;

import Tabs from './tabs.js';
import SearchReviewsLine from './SearchReviewsLine.js';
import ReviewsList from './ReviewsList.js';
import PageList from './PageList.js';

import {mapStateToProps} from './mapstatetoprops.js';

var ReviewsPageContainer = React.createClass({

    // getInitialState: function () {
    //     return {
    //       hideReview: true
    //     }
    // },
    //
    // handleShowReviewClick: function () {
    //   console.log('test1', this.state);
    //   var newState = this.state.hideReview === true ? false : true;
    //   this.setState({
    //     hideReview: newState
    //   });
    // },

    render: function () {
        return (
        <div className="container">
            <Tabs history={this.context.history} {...this.props}/>

            <section className="main">
                <section className="main-header">
                    <a href="#" className="logo-admin"></a>
                    <SearchReviewsLine/>
                </section>
                <section className="main-content">
                    <ReviewsList reviews={this.props.reviews}/>
                    <PageList maxPage={this.props.reviews.maxPage}
                              currentPage={this.props.reviews.currentPage}
                              queryParams={this.props.reviews.queryParams}
                              pathname={'/clinic_administration/reviews'}/>
                </section>

            </section>
        </div>)
    }
});

var ReviewsPage = connect(mapStateToProps)(ReviewsPageContainer);

module.exports = ReviewsPage;
