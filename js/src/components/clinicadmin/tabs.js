var React = require('react');

import {tabCreator, setMyInfoEditFlag} from './Actions.js';
import {showMessage, hideMessage} from './utils.js'

import {URL_ROOT, URL_INFO, URL_DOCTORS, URL_APPOINTMENTS, URL_REVIEWS, URL_DISCOUNTS} from './constants.js'

var Tabs = React.createClass({

    handleTab: function(tab) {
        if (this.props.tab === URL_INFO && this.props.myInfoEditFlag) {
            document.getElementById('confirm-button').addEventListener("click",
                this.onTabChange.bind(this, tab));
            showMessage('confirm', 'Acabar mudancas?', 'Você tem certeza?');
        } else {
            this.onTabChange(tab);
        }
    },

    onTabChange: function (tab) {
        hideMessage('confirm');
        this.props.dispatch(setMyInfoEditFlag(false));
        this.props.dispatch(tabCreator(tab));
        this.props.history.pushState(null, tab);
    },

    render: function () {
        return (
            <header className="page-header">
                <nav className={this.props.tab === URL_DISCOUNTS? "header-nav header-nav--promo-active" : "header-nav"}>
                    <ul className="header-nav__list">
                        <li className={this.props.tab === URL_APPOINTMENTS
                          || this.props.tab === URL_ROOT || this.props.tab === '/' ? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={this.handleTab.bind(this, URL_APPOINTMENTS)}
                                className="header-nav__link">
                                <span className="header-nav__link-text">Marcações</span>
                            </a>
                        </li>
                        <li className={this.props.tab === URL_DOCTORS? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={this.handleTab.bind(this, URL_DOCTORS)}
                               className="header-nav__link">
                               <span className="header-nav__link-text">Médicos</span>
                            </a>
                        </li>
                        <li className={this.props.tab === URL_REVIEWS? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={this.handleTab.bind(this, URL_REVIEWS)}
                                className="header-nav__link">
                                <span className="header-nav__link-text">Avaliaçoes</span>
                            </a>
                        </li>
                        <li className={this.props.tab === URL_INFO? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={this.handleTab.bind(this, URL_INFO)}
                               className="header-nav__link">
                               <span className="header-nav__link-text">Informação do clínica</span>
                            </a>
                        </li>
                    </ul>
                    <a onClick={this.handleTab.bind(this, URL_DISCOUNTS)}
                       className={this.props.tab === URL_DISCOUNTS? "header-nav__promo" : "header-nav__promo"}>Promoções</a>
                    <a href="/logout" className="header-nav__sign-out" title="Log out">
                        <i className="fa fa-sign-out" aria-hidden="true"></i>
                    </a>
                </nav>
            </header>
        )
    }
});

module.exports = Tabs;
