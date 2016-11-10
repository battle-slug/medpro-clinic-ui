var React = require('react');
var connect = require('react-redux').connect;

import Tabs from './tabs.js';
import SearchStatisticsLine from './SearchStatisticsLine.js';
import StatisticsItems from './StatisticsItems.js'
import {mapStateToProps} from './mapstatetoprops.js';

var StatisticsPageContainer = React.createClass({
  render: function() {
    return(
      <div className="container">
        <Tabs history={this.context.history} {...this.props}/>
        <section className="main">
          <section className="main-header">
            <a href="#" className="logo-admin"></a>
            <SearchStatisticsLine/>
          </section>
          <section className="main-content">
            <StatisticsItems/>
          </section>
        </section>
      </div>
    )
  }
});

var StatisticsPage = connect(mapStateToProps)(StatisticsPageContainer);

module.exports = StatisticsPage;
