var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');

var SearchReviewsLine = React.createClass({

    render: function () {
        return (
            <div>
                <div className="select-search">
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                    <Select/>
                </div>
                <div className="select-period">
                    <span className="select-period__label">Choose period</span>
                    <Datetime/>
                    <Datetime/>
                </div>
            </div>
        )
    }
});

module.exports = SearchReviewsLine;
