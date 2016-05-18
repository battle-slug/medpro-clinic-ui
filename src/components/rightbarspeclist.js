var React = require('react');
var Link = require('react-router').Link;
import {formQuery} from './utils.js'
import {currentSpecIdCreator,specNameCreator} from './actions.js'

var SpecList = React.createClass({
    render: function () {
        var specNodes = [];

        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            specNodes.push(<Spec key={this.props.optionsSpec[i].value}
                                 data={this.props.optionsSpec[i]}
                                 searchType={this.props.searchType}
                                 dispatch={this.props.dispatch}
                                 orderBy={this.props.orderBy}
                                 network={this.props.network}
                                 kids={this.props.kids}
                                 home={this.props.home}/>)
        }
        ;

        return ( <div className="specs">
            <h1>Todas as especialidades</h1>
            <ul>
                {specNodes}
            </ul>

        </div>);
    }
});

var Spec = React.createClass({
    handleClick: function () {
        this.props.dispatch(currentSpecIdCreator(this.props.data.value))
        this.props.dispatch(specNameCreator(this.props.data.label))
    },

    render: function () {
        var query = this.props.searchType == 'doctors' ? formQuery([
                {
                    name: 'speciality',
                    value: this.props.data.value
                },
                {
                    name: 'kids',
                    value: this.props.kids
                },
                {
                    name: 'home',
                    value: this.props.home
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ]) : this.props.searchType == 'clinics' ? formQuery([
                {
                    name: 'speciality',
                    value: this.props.data.value
                },
                {
                    name: 'network',
                    value: this.props.network
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ]) : formQuery([
                {
                    name: 'speciality',
                    value: this.props.data.value
                },
                {
                    name: 'page',
                    value: 1
                }
            ])
            ;

        return (
            <li onClick={this.handleClick}><Link to={this.props.searchType==='promos'?`/promos`:`/search/${this.props.searchType}`}
                      query={query}>{this.props.data.label}
            </Link></li>
        );
    }
});

module.exports = SpecList;