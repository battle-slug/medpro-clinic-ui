var React = require('react');

import ReviewExpanded from './ReviewExpanded.js';

var ReviewsItem = React.createClass({

  getInitialState: function () {
      return {
        hideReview: true
      }
  },

  handleShowReviewClick: function () {
    console.log('test1', this.state);
    var newState = this.state.hideReview === true ? false : true;
    this.setState({
      hideReview: newState
    });
  },

  render: function () {
      return (
        <li className="admin-list-line">

          <div className="admin-list-block">
            <div className="admin-list__item">{this.props.data.doctorName}</div>
            <div className="admin-list__additional">{this.props.data.doctorSpeciality}</div>
          </div>

          <div className="admin-list-block">
            <div className="admin-list__item">{this.props.data.patientName}</div>
            <div className="admin-list__additional">{this.props.data.patientEmail}</div>
            <div className="admin-list__additional">{this.props.data.patientPhone}</div>
          </div>

          <div className="admin-list-block">
            <div className="admin-list__item">18/06/16</div>
          </div>

          <div className="admin-list-block">
            <div className="rating-line">
              <div className="rating-line-block">
                <div className="rating-line__title">Profisionalismo</div>
                <div className="rating-line__value">10</div>
              </div>
              <div className="rating-line-block">
                <div className="rating-line__title">Atenção</div>
                <div className="rating-line__value">10 </div>
              </div>
              <div className="rating-line-block">
                <div className="rating-line__title">Preço\Qualidade</div>
                <div className="rating-line__value">9</div>
              </div>
            </div>
          </div>

          <div className="admin-list-block">
            <a className="edit" onClick={this.handleShowReviewClick}>
            <i className="fa fa-pencil" aria-hidden="true"></i>Ver comentario completo</a>
          </div>
          {this.state.hideReview ? '' : <ReviewExpanded handleShowReviewClick={this.handleShowReviewClick}/>}
        </li>
      )
  }
});

module.exports = ReviewsItem;
