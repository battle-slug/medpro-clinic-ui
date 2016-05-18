var React = require('react');
var Link = require('react-router').Link;
var Select = require('react-select');
var connect = require('react-redux').connect;
import {searchTypeCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import Doctor from './doctor.js'
import DocSimList from './similarsdocs.js'
import SpecList from './rightbarspeclist.js'
import ReviewList from './reviews.js'
import {mapStateToProps} from './mapstatetoprops.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './footer.js'
import PageList from './pages.js'
import PromoList from './promos.js'

var PromosContainer = React.createClass({


    render: function () {
        var index = false;

        return (
            <div id="div_promo_pagina">
                <Header />
                <SearchField history={this.context.history} index={index}
                    {...this.props}/>

                <div id="main">
                    <div className="info">
                        <div className="breadcrumbs">
                            <Link to="/">Home \ </Link>
                            PROMOÇÕES
                        </div>

                        <div className="head">
                            <div className="medicos"><h1>{this.props.promos.totalFound}</h1> <h2>promoções</h2></div>
                        </div>

                        <PromoList data={this.props.promos.resultList}/>

                        <div className="main-footer">
                            <PageList entities={this.props.promos}
                                {...this.props}/>

                            <div className="bottom-text">Deixe-nos os seus comentários. Eles permitem-nos tornar o nosso
                                serviço melhor e mais conveniente para si
                            </div>
                        </div>

                    </div>
                    <SpecList {...this.props}/>
                </div>
                <Footer />
            </div>
        )
    }
});

PromosContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Promos = connect(mapStateToProps)(PromosContainer);

module.exports = Promos;