var React = require('react');
var moment = require('moment');
var Link = require('react-router').Link;
import SpecialityList from './specialitylist.js'

var PromoList = React.createClass({
    render: function () {
        var promoNodes = this.props.data.map(function (promo) {
            return (
                <Promo key={promo.promo_id} data={promo}>
                </Promo>
            );
        });
        return (
            <div>
                {promoNodes}
            </div>
        )
    }
});


var Promo = React.createClass({

    render: function () {
        var validity = moment(this.props.data.validTo, "YYYY-MM-DD");
        return (
            <div className="promo">
                <div className="title">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}><h1>{this.props.data.name}</h1></Link>

                    <SpecialityList data={this.props.data.specialities}/>
                </div>
                <div className="info">
                    <div className="short">
                        <h2>valido até</h2>

                        <h1>{validity.day()}</h1>

                        <h2>{validity.format("MMMM YYYY")}</h2>
                    </div>
                    <div className="banner">
                        <Link to={`/clinics/${this.props.data.clinic_id}`}><img
                            src={'/resources/pics/banners/' + this.props.data.image + '.png'} width="500"/></Link>
                    </div>
                </div>
                <div className="description">
                    {this.props.data.text}
                </div>
            </div>
        )
    }
});

module.exports = PromoList;