var React = require('react');
var connect = require('react-redux').connect;
import Tabs from './Tabs.js';
import InfoComponent from './InfoComponent.js';
import Footer from './Footer.js';

import {mapStateToProps} from './Mapstatetoprops.js';

var InfoContainer = React.createClass({

    render: function () {
        return (
            <div className="container container--admin">
                <Tabs history={this.context.history} {...this.props}/>

                <section className="main">
                    <section className="main__header">
                        <a href="#" className="logo"></a>

                    </section>

                    <section className="main__content">
                        <InfoComponent {...this.props}/>
                    </section>
                </section>
                <Footer/>
            </div>
        );
    }
});


var Info = connect(mapStateToProps)(InfoContainer);

module.exports = Info;
