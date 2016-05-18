var React = require('react');
var Link = require('react-router').Link;
import {formQuery, formUrl} from './utils.js'
import {homeCreator, kidsCreator} from './actions.js'

var ChecksDoctors = React.createClass({
    handleChange: function (field, e) {
        console.log("handleAndTransit fired, field: ", field, "e: ", e);
        var checkedValue = e.target.checked ? e.target.checked : 'all';

        if (field == 'home') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'kids',
                    value: this.props.kids
                },
                {
                    name: 'home',
                    value: checkedValue
                },
                {
                    name: 'page',
                    value: 1
                },
                {
                    name: 'orderBy',
                    value: this.props.orderBy
                },
            ])
            this.props.dispatch(homeCreator(checkedValue))
            this.context.history.pushState(null, url)
        }
        else if (field == 'kids') {
            var url = formUrl('/search/doctors', [
                {
                    name: 'speciality',
                    value: this.props.specialityId
                },
                {
                    name: 'region',
                    value: this.props.regionId
                },
                {
                    name: 'kids',
                    value: checkedValue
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
            ])
            this.props.dispatch(kidsCreator(checkedValue))
            this.context.history.pushState(null, url)
        }

    },

    render: function () {
        return (

            <div className="checks">
                <input type="checkbox" id="home" type="checkbox" defaultChecked={this.props.home=='all'?false:true}
                       onChange={this.handleChange.bind(this, 'home')}/><label htmlFor="home">Atendimento ao
                domicílio</label>
                <input type="checkbox" id="kids" type="checkbox" defaultChecked={this.props.kids=='all'?false:true}
                       onChange={this.handleChange.bind(this, 'kids')}/><label htmlFor="kids">Para crianças</label>
            </div>
        );
    }
});

ChecksDoctors.contextTypes = {
    history: React.PropTypes.object.isRequired
};

module.exports = ChecksDoctors;