var React = require('react');
var connect = require('react-redux').connect;
import Counters from './counters.js'
import SearchField from './searchfield.js'
import Footer from './footer.js'
import {mapStateToProps} from './mapstatetoprops.js'

require("../../sass/full.scss");

var IndexContainer = React.createClass({
    render: function () {
        var index = true;
        return (

            <div id="div_index">
                <Counters />

                <div id="baloon">
                    <SearchField index={index}
                        {...this.props}
                                 history={this.context.history}/>
                </div>
                <Footer />
            </div>
        );
    }
});

IndexContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};


var Index = connect(mapStateToProps)(IndexContainer);

module.exports = Index;