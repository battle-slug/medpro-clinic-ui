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
      var ratingTitleStyle = {
        fontSize: '12px'
      }
      return (
        <li className="admin-list__line">

          <div className="admin-list__block">
            <div className="admin-list__item">{this.props.data.doctorReview.doctorName}</div>
            <div className="admin-list__additional">{this.props.data.doctorReview.doctorSpeciality}</div>
          </div>

          <div className="admin-list__block">
            <div className="admin-list__item">{this.props.data.doctorReview.authorName}</div>
          </div>

          <div className="admin-list__block" style={{ maxWidth: '15%' }}>
            <div className="admin-list__item">{moment.utc(this.props.data.doctorReview.created).format('DD/MM/YYYY')}</div>
          </div>

          <div className="admin-list__block">
            <div className="rating" style={{display: 'flex', justifyContent: 'space-around' }}>
              <div className="rating__block">
                <div className="rating__title" style={ratingTitleStyle}>Médico</div>
                <span className="rating__value">{this.props.data.doctorReview.score}</span>
                <span className="rating__overall">5</span>
              </div>
              <div className="rating__block">
                <div className="rating__title" style={ratingTitleStyle}>Clínica</div>
                <span className="rating__value">{this.props.data.clinicReview.score}</span>
                <span className="rating__overall">5</span>
              </div>
            </div>
          </div>

          <div className="admin-list__block">
            <a className="edit" onClick={this.handleShowReviewClick}>
            <i className="fa fa-pencil" aria-hidden="true"></i>Ver comentario completo</a>
          </div>
          {this.state.hideReview ? '' : <ReviewExpanded handleShowReviewClick={this.handleShowReviewClick}
                                                        data={this.props.data}/>}
        </li>
      )
  }
});

module.exports = ReviewsItem;
