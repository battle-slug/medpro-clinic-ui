var React = require('react');
var Link = require('react-router').Link;
import {currentRegIdCreator, currentSpecIdCreator} from './actions.js'
import {formQuery} from './utils.js'


var clinName = React.createClass({
    render: function () {
        console.log("Name: ", this.props)
        return (
            <a className="current">{this.props.clinic.commercial_name}</a>
        )
    }
});

var docName = React.createClass({
    render: function () {
        console.log("Name: ", this.props)
        return (
            <a className="current">{this.props.doctor.firstName + ' ' + this.props.doctor.lastName}</a>
        )
    }
});


var Breadcrumbs = React.createClass({

    handleClick: function () {
        this.props.dispatch(currentRegIdCreator('all'))
        this.props.dispatch(currentSpecIdCreator('all'))
    },


    render: function () {

        var query = this.props.searchType == 'doctors' ? formQuery([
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
        ]) : formQuery([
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
        ]);
        console.log("this.props.ind = ", this.props.ind)
        return (
            <div className="breadcrumbs">
                <Link to="/"> Home </Link> / <Link to={`/search/${this.props.searchType}`}
                                                   query={query}
                                                   onClick={this.handleClick}>{this.props.searchType == 'doctors' ? 'Medicos' : 'Clinicas'}</Link>
                {this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : ' / ' }
                <Link to={`/search/${this.props.searchType}`}
                      query={{speciality: this.props.specialityId}}>{this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.specName}</Link>
                {this.props.ind === 'clin' ? ' / ' + this.props.clinic.commercial_name : this.props.ind === 'doc' ? ' / ' + this.props.doctor.firstName + ' ' + this.props.doctor.lastName : null}
            </div>

        );
    }
});

module.exports = Breadcrumbs;
