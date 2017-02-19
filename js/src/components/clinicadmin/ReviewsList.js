var React = require('react');

import ReviewsItem from './ReviewsItem.js';

var ReviewsList = React.createClass({
  render: function () {
      var reviewsItemsNodes = this.props.reviews.resultList.map(review =>
        <ReviewsItem  key={review.clinicReview.review_id}
                      data={review}/>
      );

      return (
          <ul className="admin-list admin-list--reviews">

              <li className="admin-list-line admin-list-line--labels">

                <div className="admin-list-block">
                  <div className="admin-list__title">Nome do médico</div>
                </div>

                <div className="admin-list-block">
                  <div className="admin-list__title">Nome do cliente</div>
                </div>

                <div className="admin-list-block">
                  <div className="admin-list__title">Data</div>
                </div>

                <div className="admin-list-block">
                  <div className="admin-list__title">Avaliação</div>
                </div>

                <div className="admin-list-block">
                  <div className="admin-list__title"></div>
                </div>
              </li>
              {reviewsItemsNodes}
          </ul>
      )
   }
});

module.exports = ReviewsList;
