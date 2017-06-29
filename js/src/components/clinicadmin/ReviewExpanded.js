var React = require('react');

import{showMessage, hideMessage, showSpinner, hideSpinner} from './utils.js'
import {setReviews} from './Actions.js'

var ReviewExpanded = React.createClass({

  reportReview: function (event, id) {
      event.preventDefault();
      showSpinner();
      var tokenValue = $("meta[name='_csrf']").attr('content');

      $.ajax({
        url: '/api/clinic_administration/reportReview?id=' + this.props.data.id,
        dataType: 'json', headers: {
            'Accept': 'application/json', 'Content-Type': 'application/json',
            'X-CSRF-TOKEN': tokenValue
        }, type: 'POST', cache: false,
        success: function (data) {
            hideSpinner();
            showMessage('success', 'Sucesso', 'O seu relatório foi recebido');
            this.markComplained(id);
            this.props.handleShowReviewClick();
        }.bind(this),
        error: function (xhr, status, err) {
            hideSpinner();
            showMessage('fail', 'Erro', 'O seu relatório não pode ser enviado, tente novamente mais tarde');
        }.bind(this)
    });
  },

  markComplained: function(id) {
    var tempReviews = (JSON.parse(JSON.stringify(this.props.reviews)));
    for (var i = 0; i < tempReviews.resultSet.length; i++) {
      if (tempReviews.resultSet[i].clinicReview.review_id == id) {
          tempReviews.resultSet[i].reported == true;
          break;
      }
    }
    this.props.dispatch(setReviews(tempReviews));
  },

  componentDidUpdate: function() {
    console.log('componentDidUpdate');
  },

  render: function () {
      return (
        <section className='review'>
          <div className='review__block'>
            <button type="reset" className='cancel' onClick={this.props.handleShowReviewClick}>
              <i className='fa fa-close' aria-hidden='true'></i>
              <span>Fechar</span>
            </button>
            <h2 className='review__title'>Classificação do médico</h2>
            <p className='review__describe'>
              {this.props.data.doctorReview.reviewText}
            </p>
            <div className='rating'>
              <div className='rating__block'>
                <span className='rating__item'>Avaliação</span>
                <span className='rating__value'>{this.props.data.doctorReview.score}</span>
                <span className='rating__overall'>5</span>
              </div>
            </div>
          </div>
          <div className='review__block'>
            <h2 className='review__title'>Classificação do clinica</h2>
            <p className='review__describe'>
              {this.props.data.clinicReview.reviewText}
            </p>
            <form className='review-controls form'>
              <div className='rating'>
                <div className='rating__block'>
                  <span className='rating__item'>Avaliação</span>
                  <span className='rating__value'>{this.props.data.clinicReview.score}</span>
                  <span className='rating__overall'>5</span>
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
