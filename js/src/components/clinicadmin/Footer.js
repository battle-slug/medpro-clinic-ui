var React = require('react');

var Footer = React.createClass({
  render: function() {
    return (
      <footer className="page-footer">
			<a href="/" className="logo"></a>
			<ul className="page-footer__block">
				<li className="page-footer__item">
					<a className="page-footer__link" href="#">Sobre nos</a>
				</li>
				<li className="page-footer__item">
					<a className="page-footer__link" href="#">FAQ</a>
				</li>
				<li className="page-footer__item">
					<a className="page-footer__link" href="#">Termos e condições</a>
				</li>
				<li className="page-footer__item">
					<a className="page-footer__link" href="#">Programma dos parceiros</a>
				</li>
				<li className="page-footer__item">
					<a className="page-footer__link" href="#">Contatos</a>
				</li>
			</ul>
			<ul className="page-footer__block">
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
			<div className="page-footer__block">
				<span className="page-footer__copyright">All rights reserved. Copyright © 2016 — MedPRO LDA.</span>
			</div>
	  </footer>
    )
  }
});

module.exports = Footer;
