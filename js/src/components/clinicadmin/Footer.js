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
              <span>+(351) 934 087560, 10:00-19:00 em dias de semana</span>
            </li>
            <li className="page-footer__item">
              <span>Todos os direitos são reservados. Copyright © 2016 — MedPRO LDA.</span>
            </li>
        </ul>
        <ul className="page-footer__block">
            <li className="page-footer__item">
              <a className="page-footer__link" href="/about.html">Sobre nos</a>
            </li>
            <li className="page-footer__item">
              <a className="page-footer__link" href="/faq.html">FAQ</a>
            </li>
            <li className="page-footer__item">
              <a className="page-footer__link" href="/feedback.html">Feedback</a>
            </li>
            <li className="page-footer__item">
              <a className="page-footer__link" href="/terms.html">Termos e condições</a>
            </li>
            <li className="page-footer__item">
              <a className="page-footer__link" href="/prices.html">Programma dos
                    parceiros</a>
            </li>
        </ul>
        <ul className="page-footer__block page-footer__block--social">
          <li className="page-footer__item">
            <a className="page-footer__social page-footer__social--facebook"
                 href="https://www.facebook.com/medpropt"></a>
          </li>
          <li className="page-footer__item">
            <a className="page-footer__social page-footer__social--twitter"
                 href="https://twitter.com/MedMedproinbox"></a>
          </li>
          <li className="page-footer__item">
            <a className="page-footer__social page-footer__social--linkedin"
                 href="https://www.linkedin.com/company/medpropt"></a>
          </li>
        </ul>
      </footer>
    )
  }
});

module.exports = Footer;
