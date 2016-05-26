var React = require('react');
var Select = require('react-select');
var Link = require('react-router').Link;

import {tabCreator} from './actions.js';

import {URL_MYINFO, URL_MYDOCTORS} from './constants.js'


function handleTab(tab) {
    this.props.dispatch(tabCreator(tab));
    this.props.history.pushState(null, tab)
}

var Tabs = React.createClass({

    render: function () {
        return (
            <div className="menu">
                <a onClick={handleTab.bind(this, URL_MYINFO)} className={this.props.tab === URL_MYINFO? "current" : ""}>Informação do
                    clínica</a>
                <a onClick={handleTab.bind(this, URL_MYDOCTORS)} className={this.props.tab === URL_MYDOCTORS? "current" : ""}>Médicos</a>
                <a onClick={handleTab.bind(this, 3)} className={this.props.tab === 3? "current" : ""}>Marcações</a>
                <a onClick={handleTab.bind(this, 4)} className={this.props.tab === 4? "current" : ""}>Estatistica</a>
                <a onClick={handleTab.bind(this, 5)}
                   className={this.props.tab === 5? "current" : "promocoes"}>Promoções</a>
            </div>
        )
    }
});

module.exports = Tabs;