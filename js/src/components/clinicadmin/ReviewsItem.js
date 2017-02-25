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
        <li className="admin-list-line">

          <div className="admin-list-block">
            <div className="admin-list__item">{this.props.data.doctorReview.doctorName}</div>
            <div className="admin-list__additional">{this.props.data.doctorReview.doctorSpeciality}</div>
          </div>

          <div className="admin-list-block">
            <div className="admin-list__item">{this.props.data.doctorReview.authorName}</div>
          </div>

          <div className="admin-list-block">
            <div className="admin-list__item">{moment.utc(this.props.data.doctorReview.created).format('DD/MM/YYYY')}</div>
          </div>

          <div className="admin-list-block">
            <div className="rating-line" style={{ justifyContent: 'space-around' }}>
              <div className="rating-line-block">
                <div className="rating-line__title">Médico avaliação</div>
                <div className="rating-line__value">{this.props.data.doctorReview.score}</div>
              </div>
              <div className="rating-line-block">
                <div className="rating-line__title">Clínica avaliação</div>
                <div className="rating-line__value">{this.props.data.clinicReview.score}</div>
              </div>
            </div>
          </div>

          <div className="admin-list-block">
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
