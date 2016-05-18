var React = require('react');
var Link = require('react-router').Link;

var Header = React.createClass({
    render: function () {
        return (
            <div id="header">
                <Link to="/register" className="search">Register clinic</Link>
                <Link to="/" className="logo"></Link>

                <div className="lang">
                    <a href="">EN</a> / <a href="" className="current">PT</a>
                </div>
            </div>
        );
    }
});

module.exports=Header