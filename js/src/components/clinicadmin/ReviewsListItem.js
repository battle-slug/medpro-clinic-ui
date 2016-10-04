var React = require('react');

import ReviewElement from './ReviewElement.js';

var ReviewsListItem = React.createClass({
  render: function () {
      return (
        <li className="admin-list-line">

          <div className="admin-list-block">
            <div className="admin-list__item">Tiago Pereira</div>
            <div className="admin-list__additional">Especialidade</div>
          </div>

          <div className="admin-list-block">
            <div className="admin-list__item">Alex Demchine</div>
            <div className="admin-list__additional">email</div>
            <div className="admin-list__additional">telemóvel</div>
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
            <a className="edit"><i className="fa fa-pencil" aria-hidden="true"></i>Ver comentario completo</a>
          </div>
          <ReviewElement/>
        </li>
      )
  }
});

module.exports = ReviewsListItem;
