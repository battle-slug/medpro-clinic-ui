var React = require('react');
var Link = require('react-router').Link;

var Footer = React.createClass({
  render: function() {
    return (
      <footer className="page-footer">
  			<ul className="page-footer__block">
  				<li className="page-footer__item">
  					<Link to="/" className="logo"></Link>
  				</li>
  				<li className="page-footer__item">
  					<i className="fa fa-phone" aria-hidden="true"></i>
  					<span>(351) 934 087560, 10:00-19:00 em dias de semana</span>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__link" href="mailto:ceo@medpro.pt">
  						<i className="fa fa-envelope" aria-hidden="true"></i>
  						<span>ceo@medpro.pt</span>
  					</a>
  				</li>
  				<li className="page-footer__item">
  					<span>All rights reserved. Copyright © 2016 — MedPRO LDA.</span>
  				</li>
  			</ul>
  			<ul className="page-footer__block">
  				<li className="page-footer__item">
  					<a className="page-footer__link" href="about.html">Sobre nos</a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__link" href="faq.html">FAQ</a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__link" href="terms.html">Termos e condições</a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__link" href="prices.html">Programma dos parceiros</a>
  				</li>
  			</ul>
  			<ul className="page-footer__block page-footer__block--social">
  				<li className="page-footer__item">
  					<a className="page-footer__social page-footer__social--facebook" href="#"></a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__social page-footer__social--twitter" href="#"></a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__social page-footer__social--linkedin" href="#"></a>
  				</li>
  				<li className="page-footer__item">
  					<a className="page-footer__social page-footer__social--google" href="#"></a>
  				</li>
  			</ul>
    	</footer>
    )
  }
});

module.exports = Footer;
