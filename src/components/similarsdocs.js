var React = require('react');
var Link = require('react-router').Link;

var DocSimList = React.createClass({
    getInitialState: function () {
        return {data: []};
    },

    componentWillReceiveProps: function (nextProps) {

        $.ajax({
            url: "/api/alike/doctors/" + nextProps.doctor.doctor_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({
                    data: data
                })

            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },


    render: function () {

        var docNodes = this.state.data.map(function (doc) {
            return (
                <DocSim key={doc.doctor_id} data={doc}>
                </DocSim>
            );
        });
        return (
            <div className="similars brd-cyan-top">
                <div>Especialistas parecidos:</div>
                {docNodes}
            </div>
        )
    }
});

var DocSim = React.createClass({
    render: function () {
        return (
            <div>
                <div>
                    <div><Link to={`/doctors/${this.props.data.doctor_id}`}><img
                        className="photo_circular"
                        src={'/resources/pics/' + this.props.data.image + '.png'}/></Link></div>
                    <div>

                        <Link
                            to={`/doctors/${this.props.data.doctor_id}`}>{this.props.data.firstName+' '+this.props.data.lastName}</Link>
                    </div>
                </div>
                <div>
                    <div className="rating">
                        <div className="title">Rating</div>
                        <div className="value">{this.props.data.rating}</div>
                        <div className="total">/10</div>
                    </div>
                    <div className="aval">
                        <div className="title">Avaliações</div>
                        <div className="value">{this.props.data.reviewsNumber}</div>
                    </div>
                </div>
            </div>
        )
    }
});

module.exports = DocSimList;