var React = require('react');

var StatisticsItems = React.createClass({
  render: function() {
    return (
      <ul className="stats">
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Melhor medico <span className="usual-font">pelo raiting</span></h2>
            <div className="stats__block-name">
              <div className="stats__name">Nome do médico</div>
              <div className="stats__spec">Especialidade</div>
            </div>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__title">Rating</span>
            <span className="stats-rating__value">10</span>
            <span className="stats-rating__overall">/10</span>
            <span className="stats-rating__reviews-title">Avaliações</span>
            <span className="stats-rating__reviews-number">94</span>
          </div>
        </li>
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Melhor medico <span className="usual-font">pelos marcações</span></h2>
            <div className="stats__block-name">
              <div className="stats__name">Nome do médico</div>
              <div className="stats__spec">Especialidade</div>
            </div>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__title">Marcações</span>
            <span className="stats-rating__value">273</span>
            <span className="stats-rating__period">/mes</span>
          </div>
        </li>
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Quantidade dos marcações <span className="usual-font">por mes</span></h2>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__value">13 775</span>
            <span className="stats-rating__period">/mes</span>
          </div>
        </li>
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Melhor especialidade <span className="usual-font">pelos marcações</span></h2>
            <div className="stats__block-name">
              <div className="stats__name">Especialidade</div>
            </div>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__value">2 931</span>
            <span className="stats-rating__period">/mes</span>
          </div>
        </li>
        <li className="stats__item stats__item--graph">
          <h2 className="stats__title">Quantidade dos marcações por todos as esecialidades por dia</h2>
          <div className="stats__graph">Place for graph</div>
          <div className="stats-rating">
            <span className="stats__current-month">augosto 2016</span>
            <span className="stats-rating__title">Marcações</span>
            <span className="stats-rating__value">3 367</span>
            <span className="stats-rating__period">/dia</span>
          </div>
        </li>
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Quantidade dos marcações <span className="usual-font">demarcadas</span></h2>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__value">231</span>
            <span className="stats-rating__period">/mes</span>
          </div>
        </li>
        <li className="stats__item">
          <div className="stats__block">
            <h2 className="stats__title">Quantidade dos marcações <span className="usual-font">alteradas</span></h2>
          </div>
          <div className="stats-rating">
            <span className="stats-rating__value">129</span>
            <span className="stats-rating__period">/mes</span>
          </div>
        </li>
      </ul>
    )
  }
});

module.exports = StatisticsItems;
