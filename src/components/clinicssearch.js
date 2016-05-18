var React = require('react');
var Link = require('react-router').Link;
var connect = require('react-redux').connect;
import {searchTypeCreator, networkCreator} from './actions.js'
import Breadcrumbs from './breadcrumbs.js'
import Header from './header.js'
import SearchField from './searchfield.js'
import ClinicsList from './clinicslist.js'
import SummaryClinics from './summaryclinics.js'
import SpecList from './rightbarspeclist.js'
import {mapStateToProps} from './mapstatetoprops.js'
import PageList from './pages.js'
import {formQuery, formUrl} from './utils.js'
import Footer from './footer.js'

var ClinicsContainer = React.createClass({


    render: function () {
        var index = false;
        return (
            <div id="div_clinicas">
                <Header />

                <SearchField history={this.context.history} index={index} handleTab={this.handleTab}
                    {...this.props}/>

                <div id="main">
                    <div className="info">
                        <Breadcrumbs {...this.props}/>

                        <div className="note">
                            <h1>{this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.specName}</h1>
                            {this.props.specialityId == 'all' ? null : this.props.specialityId == undefined ? null : this.props.doctors.specialityDescription}
                        </div>


                        <SummaryClinics {...this.props}/>

                        <ClinicsList data={this.props.clinics.resultList}/>

                        <div className="main-footer">
                            <PageList entities={this.props.clinics}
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
        );
    }
});

ClinicsContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Clinics = connect(mapStateToProps)(ClinicsContainer);

module.exports = Clinics;