/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
import MyDoctorAddShared from './myDoctorAddShared.js'

import {setEditDoctorFlag, setDoctorEdit} from './actions.js'


var MyDoctor = React.createClass({

    render: function () {
        return (
            <div className="medic">
                <div className="info_container">
                    <div className="ratings">
                        <div className="name">
                            <h1>{this.props.data.firstName} {this.props.data.lastName}</h1>

                            <h2>{this.props.data.specialitiesInString}</h2>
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
                        <div className="exper">esperiência {new Date().getFullYear() - this.props.data.startedWorking}
                            anos
                        </div>
                        <div className="price">
                            <div className="title">Preço:</div>
                            <div className="value">{this.props.data.price.toFixed(2)} &euro;</div>
                        </div>
                        <div className="fill"></div>
                        <a onClick={this.props.handleEditClick} className="edit-medic">Editar</a>
                    </div>
                </div>
            </div>
        );
    }
});


var MyDoctorContainer = React.createClass({

    getInitialState: function () {
        return ({
            edit: false
        })
    },

    getDoctorSpecialities: function () {
        $.ajax({
            url: "/api/getDoctorSpecialitiesList?doctorProfile_id=" + this.props.data.doctorprofile_id,
            dataType: 'json',
            cache: false,
            success: function (data) {
                var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.data)));
                tempEditDoctor.specialities = data;
                this.props.dispatch(setDoctorEdit(tempEditDoctor));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    handleEditClick: function () {
        if (this.props.doctorEditFlag === this.props.data.doctor_id) {
            this.props.dispatch(setEditDoctorFlag(-1));
            this.props.dispatch(setDoctorEdit({}));
        } else {
            this.props.dispatch(setEditDoctorFlag(this.props.data.doctor_id));
            this.props.dispatch(setDoctorEdit(this.props.data));
            this.getDoctorSpecialities();
        }
    },

    render: function () {
        return (
            this.props.doctorEditFlag === this.props.data.doctor_id ?
                <MyDoctorAddShared handleShowClick={this.handleEditClick} data={this.props.doctorEdit}
                                   dispatch={this.props.dispatch} doctorEditFlag={this.props.doctorEditFlag}
                                   optionsSpec={this.props.optionsSpec} doctorEdit={this.props.doctorEdit}
                                   newDoctor={this.props.newDoctor}
                                   saveButtonName="Guardar" hideFormSign="Hide form and reset changes">

                    <div className="title">
                        <div className="name">{this.props.data.firstName} {this.props.data.lastName}</div>
                        <a onClick={this.props.handleEditClick} className="edit">Tirar médico</a>

                        <div className="fill"></div>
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
                </MyDoctorAddShared> :
                <MyDoctor handleEditClick={this.handleEditClick} {...this.props}/>
        );
    }
});

module.exports = MyDoctorContainer;