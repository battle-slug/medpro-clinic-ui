var React = require('react');

import DiscountsItem from './DiscountsItem.js';

var DiscountsList = React.createClass({

  render: function() {
    var discountsItemsNodes = this.props.discounts.resultSet.map(listItem =>
    <DiscountsItem  key={listItem.id}
                    data={listItem}
                    discounts={this.props.discounts}
                    editDiscount={this.props.editDiscount}
                    specialitiesOptions={this.props.specialitiesOptions}
                    wrongFields={this.props.wrongFieldsInEditDiscount}
                    dispatch={this.props.dispatch}
                    cleanedObject={this.props.cleanedObject}
                    handleAddDiscountClick={this.props.handleAddDiscountClick}/>
    );
    return (
      <ul className='promotion promotion--admin'>
          {discountsItemsNodes}
      </ul>
    )
  }
});

module.exports = DiscountsList;
