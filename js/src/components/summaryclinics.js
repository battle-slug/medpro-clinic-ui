var React = require('react');
var Link = require('react-router').Link;
import {orderByCreator} from './actions.js';
import {formQuery} from './utils.js';
import RadioClinics from './radioclinics.js'


var SummaryClinics = React.createClass({


    handleRating: function () {
        this.props.dispatch(orderByCreator('rating'))
    },

    handleReviews: function () {
        this.props.dispatch(orderByCreator('reviewsNumber'))
    },


    render: function () {

        var queryRating = formQuery([
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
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
                value: 'rating'
            },
        ])
        var queryReviews = formQuery([
            {
                name: 'speciality',
                value: this.props.specialityId
            },
            {
                name: 'region',
                value: this.props.regionId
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
                value: 'reviewsNumber'
            },
        ])
        return (


            <div className="head">
                <div className="medicos"><h1>{this.props.clinics.totalFound}</h1> <h2>clinicas</h2></div>
                <div className="order">
                    Ordenar por:
                    <Link
                        to={`/search/clinics`}
                        query={queryRating}
                        onClick={this.handleRating}>Rating</Link>
                    <Link
                        to={`/search/clinics`}
                        query={queryReviews}
                        onClick={this.handleReviews}>Avaliações</Link>
                </div>
                <RadioClinics {...this.props}/>
            </div>



        );
    }
});

module.exports = SummaryClinics;