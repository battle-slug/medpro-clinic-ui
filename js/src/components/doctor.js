var React = require('react');
var Link = require('react-router').Link;
import DoctorClinicsList from './doctorclinicslist.js'
import SpecialityList from './specialitylist.js'
import {docIndDispatcher} from './dispatchers.js'

var Doctor = React.createClass({

    handleSchedule: function () {
        docIndDispatcher(this.props.data)
    },

    render: function () {
        console.log("Doctor in Doctor is ", this.props.data)
        return (
            <div className="person">
                <div className="photo_container">
                    {this.props.ind === 'doc' ? <img
                        src={'/resources/pics/' + this.props.data.image + '.png'} className="photo_circular"/> :
                        <Link to={`/doctors/${this.props.data.doctor_id}`}><img
                            src={'/resources/pics/' + this.props.data.image + '.png'}
                            className="photo_circular"/></Link>}


                    <div>esperiençia</div>
                    <div> {new Date().getFullYear() - this.props.data.startedWorking} anos
                    </div>
                </div>

                <div className="info_container">
                    <div className="ratings">
                        <div className="name">
                            {this.props.ind === 'doc' ? null :
                                <Link to={`/doctors/${this.props.data.doctor_id}`}>
                                    <h1>{this.props.data.firstName} {this.props.data.lastName}</h1></Link>}

                            {this.props.ind === 'doc' ? null : <SpecialityList data={this.props.data.specialities}/>}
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
                    <div className="descr">{this.props.data.description}</div>


                    <div className="buttons">


                        <Link to={`/schedule`} className="button" onClick={this.handleSchedule}>Marcar consulta</Link>

                        <div className="price">
                            <div
                                className="title">{this.props.data.price == null && this.props.ind ? null : 'Preço: '}</div>
                            <div
                                className="value">{this.props.data.price != null && !this.props.ind ? this.props.data.price.toFixed(2) + ' €' : this.props.data.price == null && this.props.ind!=='doc' && this.props.data.clinics.length > 0 ? this.props.data.clinics[0].price.toFixed(2) + ' €' : null}</div>
                        </div>
                    </div>

                    {this.props.ind ==='clin' ? null :
                        <DoctorClinicsList data={this.props.data.clinics} doctor={this.props.data}/>}
                </div>
            </div>
        );
    }
});


module.exports = Doctor;