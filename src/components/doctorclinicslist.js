var React = require('react');
var Link = require('react-router').Link;

var DoctorClinicsList = React.createClass({

    render: function () {
        var clinicNodes = this.props.data.map(function (clinic) {
            return (
                <DoctorClinic key={clinic.id.clinic_id} data={clinic}/>
            );
        });
        return <div className="list"> {clinicNodes} </div>;
    }
});

var DoctorClinic = React.createClass({

    render: function () {
        return (

            <div className="row">
                <Link
                    to={`/clinics/${this.props.data.id.clinic_id}`}>{this.props.data.commercial_name}</Link>

                <div>{this.props.data.address}</div>
                <div className="price">Price: {this.props.data.price.toFixed(2)} &euro;</div>
                <div>
                    <input type="checkbox"
                           id={this.props.data.id.clinic_id+'-'+this.props.data.id.doctor_id}></input><label
                    htmlFor={this.props.data.id.clinic_id+'-'+this.props.data.id.doctor_id}>(click to show
                    map)</label>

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
        );
    }
});

module.exports = DoctorClinicsList;