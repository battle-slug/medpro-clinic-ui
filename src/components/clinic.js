var React = require('react');
var Link = require('react-router').Link;
import SpecialityList from './specialitylist.js'


var ClinMarcar = React.createClass({
    render: function () {
        return (
            <Link to={`/clinics/${this.props.data.clinic_id}`} className="button">*Marcar consulta</Link>
        )
    }
});

var Clinic = React.createClass({

    render: function () {
        console.log("Rendering clinic, ", this.props.data)
        return (
            <div className="clinica">
                <div className="photo_container">
                    <Link to={`/clinics/${this.props.data.clinic_id}`}><img
                        src={'/resources/pics/' + this.props.data.image + '.png'} className="photo_circular"/></Link>
                </div>

                <div className="info_container">
                    <div className="ratings">
                        <div className="name">
                            <Link to={`/clinics/${this.props.data.clinic_id}`}>
                                <h1>{this.props.data.commercial_name}</h1></Link>
                        </div>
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

                    <div className="descr">
                        {this.props.data.description}
                    </div>

                    <div className="buttons">
                        {this.props.ind ? null : <ClinMarcar data={this.props.data}/>}
                        <div className="worktime">
                            {this.props.data.schedule}
                        </div>
                    </div>

                    <div className="list">
                        <div className="row">
                            <div>{this.props.data.address}</div>

                            <div>
                                <input type="checkbox" id={this.props.data.clinic_id}/><label
                                htmlFor={this.props.data.clinic_id}>(click to show map)</label>

                                <div className="map brd">
                                    <iframe
                                        width="520"
                                        height="250"
                                        frameBorder="0" style={{border:0}}
                                        src={"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.data.address)}
                                        allowFullScreen>
                                    </iframe>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        );
    }
});

module.exports = Clinic;