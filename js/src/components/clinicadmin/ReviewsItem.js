var React = require('react');
var moment = require('moment');

import ReviewExpanded from './ReviewExpanded.js';

var ReviewsItem = React.createClass({

  getInitialState: function () {
      return {
        hideReview: true
      }
  },

  handleShowReviewClick: function () {
    var newState = this.state.hideReview === true ? false : true;
    this.setState({
      hideReview: newState
    });
  },

  render: function () {
    return (
      <li className={!this.props.data.clinicReview.reported ? "admin-list__line" : "admin-list__line"
      + " disabled disabled--complained"}>

        <div className="admin-list__block">
          <div className="admin-list__item">{this.props.data.doctorReview.doctorName}</div>
          <div className="admin-list__additional">{this.props.data.doctorReview.doctorSpeciality}</div>
        </div>

        <div className="admin-list__block">
          <div className="admin-list__item">{this.props.data.doctorReview.authorName}</div>
        </div>

        <div className="admin-list__block">
          <div className="admin-list__item">{moment.utc(this.props.data.doctorReview.created).format('DD/MM/YYYY')}</div>
        </div>

        <div className="admin-list__block">
          <div className="rating">
            <div className="rating__block">
              <div className="rating__title">Médico</div>
              <span className="rating__value">{this.props.data.doctorReview.score}</span>
              <span className="rating__overall">5</span>
            </div>
            <div className="rating__block">
              <div className="rating__title">Clínica</div>
              <span className="rating__value">{this.props.data.clinicReview.score}</span>
              <span className="rating__overall">5</span>
            </div>
          </div>
        </div>

        <div className="admin-list__block">
          <button type="button" className="edit" onClick={this.handleShowReviewClick}>
          <i className="fa fa-pencil" aria-hidden="true"></i>Ver comentario completo</button>
        </div>
        {this.state.hideReview ? '' : <ReviewExpanded handleShowReviewClick={this.handleShowReviewClick}
                                                      data={this.props.data}
                                                      {...this.props}/>}
      </li>
    )
  }
});

module.exports = ReviewsItem;
