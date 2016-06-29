var React = require('react');
var Select = require('react-select');
var Link = require('react-router').Link;

import {tabCreator} from './actions.js';

import {URL_MYINFO, URL_MYDOCTORS, URL_MYAPPOINTMENTS} from './constants.js'


function handleTab(tab) {
    this.props.dispatch(tabCreator(tab));
    this.props.history.pushState(null, tab)
}

var Tabs = React.createClass({

    render: function () {
        return (
            <header className="page-header">
                <nav className="header-nav">
                    <ul className="header-nav-list">
                        <li className={this.props.tab === URL_MYINFO? "active" : ""}>
                            <a onClick={handleTab.bind(this, URL_MYINFO)}
                               className="header-nav-list__item"><span>Informação do
                                clínica</span></a>
                        </li>
                        <li className={this.props.tab === URL_MYDOCTORS? "active" : ""}>
                            <a onClick={handleTab.bind(this, URL_MYDOCTORS)}
                               className="header-nav-list__item"><span>Médicos</span></a>
                        </li>
                        <li className={this.props.tab === URL_MYAPPOINTMENTS? "active" : ""}>
                            <a onClick={handleTab.bind(this, URL_MYAPPOINTMENTS)}
                               className="header-nav-list__item"><span>Marcações</span></a>
                        </li>
                        <li className={this.props.tab === URL_MYINFO? "active" : ""}>
                            <a onClick={handleTab.bind(this, 4)}
                               className="header-nav-list__item"><span>Estatistica</span></a>
                        </li>
                    </ul>
                    <a onClick={handleTab.bind(this, 5)}
                       className={this.props.tab === 5? "current" : "header-nav__promo"}>Promoções</a>
                </nav>
            </header>
        )
    }
});

module.exports = Tabs;