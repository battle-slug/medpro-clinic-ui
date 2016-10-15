var React = require('react');
var Select = require('react-select');
var Link = require('react-router').Link;

import {tabCreator} from './actions.js';

import {URL_ROOT, URL_MYINFO, URL_MYDOCTORS, URL_MYAPPOINTMENTS} from './constants.js'


function handleTab(tab) {
    this.props.dispatch(tabCreator(tab));
    this.props.history.pushState(null, tab)
}

var Tabs = React.createClass({

    render: function () {
        return (
            <header className="page-header">
                <nav className="header-nav">
                    <ul className="header-nav__list">
                        <li className={this.props.tab === URL_MYINFO? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={handleTab.bind(this, URL_MYINFO)}
                               className="header-nav__link">
                               <span className="header-nav__link-text">Informação do clínica</span>
                            </a>
                        </li>
                        <li className={this.props.tab === URL_MYDOCTORS? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={handleTab.bind(this, URL_MYDOCTORS)}
                               className="header-nav__link">
                               <span className="header-nav__link-text">Médicos</span>
                            </a>
                        </li>
                        <li className={this.props.tab === URL_MYAPPOINTMENTS
                          || this.props.tab === URL_ROOT? "header-nav__item header-nav__item--active" : "header-nav__item"}>
                            <a onClick={handleTab.bind(this, URL_MYAPPOINTMENTS)}
                                className="header-nav__link">
                                <span className="header-nav__link-text">Marcações</span>
                            </a>
                        </li>
                    </ul>
                    <a onClick={handleTab.bind(this, 5)}
                        className={this.props.tab === 5? "current" : "header-nav__promo"}>Promoções</a>
                    <a href="/logout"className="header-nav__sign-out" title="Log out">
                        <i className="fa fa-sign-out" aria-hidden="true"></i>
                    </a>
                </nav>
            </header>
        )
    }
});

module.exports = Tabs;
