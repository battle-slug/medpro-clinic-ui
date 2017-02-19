var React = require('react');

import{showMessage, hideMessage} from './utils.js'

var ReviewExpanded = React.createClass({

  showSpinner: function() {
    var el = document.getElementById('spinner');
    el.classList.remove('invisible');
  },

  hideSpinner: function() {
    var el = document.getElementById('spinner');
    el.classList.add('invisible');
  },

  reportReview: function(event) {
    event.preventDefault();
    this.showSpinner();
    var tokenValue = $("meta[name='_csrf']").attr('content');

    $.ajax({
        url: '/api/clinic_administration/send_review_to_moderator?review_id=' + this.props.data.clinicReview.review_id,
        dataType: 'json',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': tokenValue
        },
        type: 'POST',
        // data: JSON.stringify(this.props.data),
        cache: false,
        success: function (data) {
          this.hideSpinner();
          showMessage('success', 'Success', 'Your report was received');
        }.bind(this),
        error: function (xhr, status, err) {
          this.hideSpinner();
          showMessage('fail', 'Error', 'Your report could not be sent');
        }.bind(this)
    });
  },

  render: function () {
      return (
        <section className='review' style={{ flexGrow: '1' }}>
          <div className='review-block'>
            <a className='cancel' onClick={this.props.handleShowReviewClick}>
              <i className='fa fa-close' aria-hidden='true'></i>
              <span>Fechar</span>
            </a>
            <h2 className='review__title'>Classificação do médico</h2>
            <p className='review__describe' style={{ margin: '10px 0' }}>
              {this.props.data.doctorReview.reviewText}
            </p>
            <div className='rating'>
              <div className='rating-block' style={{ marginLeft: '0' }}>
                <span className='rating__item'>Rating</span>
                <span className='rating__value'>{this.props.data.doctorReview.score}</span>
                <span className='rating__overall'>/5</span>
              </div>
            </div>
          </div>
          <div className='review-block'>
            <h2 className='review__title'>Classificação do clinica</h2>
            <p className='review__describe' style={{ margin: '10px 0' }}>
              {this.props.data.clinicReview.reviewText}
            </p>
            <form className='review-controls form'>
              <div className='rating'>
                <div className='rating-block' style={{ marginLeft: '0' }}>
                  <span className='rating__item'>Rating</span>
                  <span className='rating__value'>{this.props.data.clinicReview.score}</span>
                  <span className='rating__overall'>/5</span>
                </div>
              </div>
              <button className='btn btn--right' onClick={this.reportReview}>
                <span>Enviar para o moderador</span>
              </button>
            </form>
          </div>
        </section>
      )
  }
});

module.exports = ReviewExpanded;
