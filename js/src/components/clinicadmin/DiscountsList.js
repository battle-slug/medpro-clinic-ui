var React = require('react');

import DiscountsItem from './DiscountsItem.js';

var DiscountsList = React.createClass({
    render: function() {

        var discountsItemsNodes = this.props.discounts.resultSet.map(listItem =>
        <DiscountsItem  key={listItem.id}
                        data={listItem}
                        discounts={this.props.discounts}
                        {...this.props}
                        handleAddDiscountClick={this.props.handleAddDiscountClick}/>
        );
        return (
          <ul className="promotion promotion--admin">
              {discountsItemsNodes}
          </ul>
        )
    }
});

module.exports = DiscountsList;
