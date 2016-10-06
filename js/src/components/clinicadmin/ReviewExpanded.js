var React = require('react');

var ReviewExpanded = React.createClass({
  render: function () {
      return (
        <section className="review">
          <div className="review-block">
            <a className="cancel" onClick={this.props.handleShowReviewClick}>
              <i className="fa fa-close" aria-hidden="true"></i>
              <span>Fechar</span>
            </a>
            <h2 className="review__title">Classificação do médico</h2>
            <p className="review__describe">
              Ele é especialista no tratamento, diagnóstico de doenças do aparelho geniturinário no homem, do trato urinário em mulheres.
        Profissionalmente tratar a infertilidade masculina, adenoma de próstata, impotência, disfunção erétil, litíase urinária, e outros.
        Dr. Pereira cirurgia urológica carrega diferentes graus de complexidade.
            </p>
            <div className="rating">
              <div className="rating-block">
                <span className="rating__item">Profisionalismo</span>
                <span className="rating__value">6</span>
              </div>
              <div className="rating-block">
                <span className="rating__item">Atenção</span>
                <span className="rating__value">8</span>
              </div>
              <div className="rating-block">
                <span className="rating__item">Preço\Qualidade</span>
                <span className="rating__value">8</span>
              </div>
              <div className="rating-block rating-block--total">
                <span className="rating__item">Raiting total</span>
                <span className="rating__value">10</span>
                <span className="rating__overall">/10</span>
              </div>
            </div>
          </div>
          <div className="review-block">
            <h2 className="review__title">Classificação do clinica</h2>
            <p className="review__describe">
              Ele é especialista no tratamento, diagnóstico de doenças do aparelho geniturinário no homem, do trato urinário em mulheres.
        Profissionalmente tratar a infertilidade masculina, adenoma de próstata, impotência, disfunção erétil, litíase urinária, e outros.
        Dr. Pereira cirurgia urológica carrega diferentes graus de complexidade.
            </p>
            <form className="review-controls form">
              <div className="review-controls__item form__item">
                <input type="checkbox" id="check1"/>
                <label htmlFor="check1">Dar atenção ao moderator</label>
              </div>
              <div className="review-controls__item form__item">
                <span>O comentario foi ùtil</span>
                <div className="review-controls-options">
                  <div className="review-controls__item form__item">
                    <input type="radio" id="radio1" name="radio" defaultChecked/>
                    <label htmlFor="radio1">Sim</label>
                  </div>
                  <div className="review-controls__item form__item">
                    <input type="radio" id="radio2" name="radio"/>
                    <label htmlFor="radio2">Não</label>
                  </div>
                </div>
              </div>
              <button className="btn btn--right">
                <span>Send</span>
              </button>
            </form>
          </div>
        </section>
      )
  }
});

module.exports = ReviewExpanded;
