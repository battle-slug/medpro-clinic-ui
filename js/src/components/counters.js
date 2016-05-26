var React = require('react');

var Counters = React.createClass({

    loadCountersFromServer: function () {
        $.ajax({
            url: "/api/counters/",
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({data: data});
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    getInitialState: function () {
        return {data: {}};
    },

    componentDidMount: function () {
        this.loadCountersFromServer();
    },


    render: function () {
        return (
            <div id="counters">
                <div>
                    <h1>{this.state.data.quantityOfAppointments}</h1>
                    <h2>marcaçoes por dia</h2>
                </div>
                <div>
                    <h1>{this.state.data.quantityOfClinics}</h1>
                    <h2>clinicas em base</h2>
                </div>
                <div>
                    <h1>{this.state.data.quantityOfDoctors}</h1>
                    <h2>especialistas em base</h2>
                </div>
                <div>
                    <h1>{this.state.data.quantityOfReviews}</h1>
                    <h2>avaliaçoes</h2>
                </div>
            </div>
        );
    }
});

module.exports = Counters