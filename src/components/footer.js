var React = require('react');
var Link = require('react-router').Link;

var Footer = React.createClass({
    render: function () {
        return (


            <div id="footer-container">
                <Link to="/" className="logo"></Link>

                <div className="links">
                    <Link to="#">Sobre nos</Link> |
                    <Link to="#">FAQ</Link> |
                    <Link to="#">Termos e condições</Link> |
                    <Link to="#">Programma dos parceiros</Link> |
                    <Link to="#">Contatos</Link>
                </div>

                <div className="socials">
                    <Link to="#"><img src="/resources/images/facebook31.svg"/></Link>
                    <Link to="#"><img src="/resources/images/twitter21.svg"/></Link>
                    <Link to="#"><img src="/resources/images/linkedin24.svg"/></Link>
                    <Link to="#"><img src="/resources/images/google120.svg"/></Link>
                </div>

                <div className="copyright">All rights reserved. Copyright © 2016 - MedPRO LDA.</div>
            </div>

        )
    }
});


module.exports = Footer