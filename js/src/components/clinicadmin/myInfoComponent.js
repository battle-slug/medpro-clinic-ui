var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {setMyClinicInfo, setMyInfoEditFlag} from './actions.js'

import {mapStateToProps} from './mapstatetoprops.js';

function intersperse(arr, sep) {
    if (arr.length === 0) {
        return [];
    }
    return arr.slice(1).reduce(function (xs, x, i) {
        return xs.concat([sep, x]);
    }, [arr[0]]);
}


var MyInfoComponent = React.createClass({

    getMyInfo: function () {
        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        $.ajax({
            url: "/api/getMyInfo",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                el.classList.add("invisible");
                this.props.dispatch(setMyClinicInfo(data));
            }.bind(this),
            error: function (xhr, status, err) {
                el.classList.add("invisible");
                for (var key in err) {
                    var node = document.createElement("LI");
                    var textnode = document.createTextNode(err[key]);
                    node.appendChild(textnode);
                    document.getElementById("alert-fail-messages").appendChild(node);
                }
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
            }.bind(this)
        });
    },

    //componentDidMount: function () {
    //    this.getMyInfo();
    //},

    handleEditClick: function (event) {
        event.preventDefault();
        if (this.props.myInfoEditFlag) {
            this.props.dispatch(setMyInfoEditFlag(false))
        } else {
            this.props.dispatch(setMyInfoEditFlag(true))
        }
    },

    render: function () {
        return (
            this.props.myInfoEditFlag ? <MyInfoEditForm handleEditClick={this.handleEditClick} {...this.props} /> :
                <MyInfoShow handleEditClick={this.handleEditClick} {...this.props}  />
        );
    }
});


var MyInfoShow = React.createClass({

    renderArrayToString: function (array, fieldName) {
        return array.map(a => a[fieldName]).join(', ');
    },


    render: function () {
        console.log("current clinic info: ", this.props.clinicInfo);
        return (
            <section className="main-content">
                <section className="info-clinic info-clinic-general-block">
                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Nome completo</span>
                        <span className="info-clinic__value">{this.props.clinicInfo.commercial_name}</span>
                    </div>
                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Morada</span>
                        <span className="info-clinic__value">{this.props.clinicInfo.address}</span>
                    </div>

                    <div className="info-clinic-contacts">
                        <div className="info-clinic__item">
                            <span className="info-clinic__label">Email</span>
                            <span className="info-clinic__value">{this.props.clinicInfo.email}</span>
                        </div>
                        <div className="info-clinic__item">
                            <span className="info-clinic__label">NIF</span>
                            <span className="info-clinic__value">{this.props.clinicInfo.nif}</span>
                        </div>
                        <div className="info-clinic__item">
                            <span className="info-clinic__label">Contacto telefónico</span>
                            <span className="info-clinic__value">{this.props.clinicInfo.phone}</span>
                        </div>
                    </div>

                    <div className="info-clinic__item info-clinic__image">
                        <span className="info-clinic__label">Logotipo</span>
                        <img src={'/resources/pics/' + this.props.clinicInfo.image + '.png'} alt="Imagem" width="70"
                             height="70"/>
                    </div>

                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Informação</span>

                        <p className="info-clinic__value info-clinic__value--info">{this.props.clinicInfo.description}</p>
                    </div>
                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Hórario</span>
                        <span className="info-clinic__value">{this.props.clinicInfo.schedule}</span>
                    </div>

                    <iframe
                        width="800"
                        height="265"
                        frameBorder="1" style={{border: '1px solid #2BB673', color: '#2BB673'}}
                        src={"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.clinicInfo.address)}
                        allowFullScreen>
                    </iframe>
                </section>

                <section className="info-clinic-additional-block">

                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Liste das especialidades</span>
                        <span
                            className="info-clinic__value">{this.renderArrayToString(this.props.clinicInfo.specialities, "specName")}</span>
                    </div>

                    <div className="info-clinic__item">
                        <span className="info-clinic__label">Liste das seguradores</span>
                            <span
                                className="info-clinic__value">{this.renderArrayToString(this.props.clinicInfo.insuranceCompanies, "name")}</span>
                    </div>
                </section>
                <button className="btn info-clinic__btn" onClick={this.props.handleEditClick}>
                    <span>Editar</span>
                </button>
            </section>
        );
    }
});


var MyInfoEditForm = React.createClass({

    saveMyInfo: function () {
        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        $.ajax({
            url: "/api/getMyInfo",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                el.classList.add("invisible");
                this.props.dispatch(setMyClinicInfo(data));
            }.bind(this),
            error: function (xhr, status, err) {
                el.classList.add("invisible");
                for (var key in err) {
                    var node = document.createElement("LI");
                    var textnode = document.createTextNode(err[key]);
                    node.appendChild(textnode);
                    document.getElementById("alert-fail-messages").appendChild(node);
                }
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
            }.bind(this)
        });
    },


    render: function () {

        return (
            <section className="modal-info-clinic">
                <form className="modal-form">
                    <a className="add-edit cancel" onClick={this.props.handleEditClick}>
                        <i className="fa fa-close" aria-hidden="true"></i>
                        <span>Fechar forma e acabar mudanças</span>
                    </a>


                    <div className="modal-form__item">
                        <label for="1">Escreve o nome</label>
                        <input type="text" id="1" placeholder="Nome"/>
                    </div>
                    <div className="modal-form__item full-width">
                        <label for="2">Endereço</label>
                        <input type="text" id="2" placeholder="Escreve a morada"/>
                    </div>
                    <div className="modal-form__item modal-form__item--few-fields">
                        <label for="3">Telefone</label>
                        <input type="text" id="3" placeholder="Escreve o telefone"/>
                        <input type="text" placeholder="Escreve o telefone adicional"/>
                    </div>
                    <div className="modal-form__item">
                        <label for="4">NIF</label>
                        <input type="text" id="4" placeholder="Escreve o NIF"/>
                    </div>
                    <div className="modal-form__item modal-form__item--few-fields">
                        <label for="5">Contacto email</label>
                        <input type="text" id="5" placeholder="Escreve o email principal"/>
                        <input type="text" placeholder="Escreve o email adicional"/>
                    </div>
                    <div className="modal-form__item modal-form__image">
                        <label>Logotipo</label>
                        <img src="../images/person/photo1.png" alt="Imagem" width="70" height="70"/>

                        <div className="upload-image">
                            <input type="file" id="6"/>
                            <label for="6">
                                <i className="fa fa-pencil" aria-hidden="true"></i>Escolher imagem</label>
                            <span className="upload-image__file-name"><i className="fa fa-picture-o" aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
                        </div>
                    </div>

                    <div className="modal-form__item">
                        <label>Especialidades</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsSpec}
                                onChange={this.updateSpecValue}
                                searchable={true}
                                placeholder="enter speciality"

                            />

                        <div className="chosen-specs">
                            <div className="chosen-specs__item">
                                <span>Especialidade</span><span className="Select-clear-zone"></span>
                            </div>

                        </div>
                    </div>
                    <div className="modal-form__item">
                        <label>Seguro</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsSpec}
                                onChange={this.updateSpecValue}
                                searchable={true}
                                placeholder="enter speciality"

                            />


                        <div className="chosen-specs">
                            <div className="chosen-specs__item">
                                <span>Subsistema</span><span className="Select-clear-zone"></span>
                            </div>
                        </div>
                    </div>
                    <div className="modal-form__item full-width">
                        <label for="7">Informação</label>
                <textarea id="7">Ele é especialista no tratamento, diagnóstico de doenças do aparelho geniturinário no homem, do trato urinário em mulheres. Profissionalmente tratar a infertilidade masculina, adenoma de próstata, impotência, disfunção erétil, litíase
                    urinária, e outros. Dr. Pereira cirurgia urológica carrega diferentes graus de complexidade.</textarea>
                    </div>
                    <div className="modal-form__item full-width">
                        <label for="8">Hórario</label>
                        <input type="text" id="8" placeholder="Escreve o hórario da clinica"/>
                    </div>
                    <div className="modal-form-auth-block">
                        <div className="modal-form__item">
                            <label for="9">Login</label>
                            <input type="text" id="9" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label for="10">Mudar o email<sup>*</sup></label>
                            <input type="text" id="10" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label for="11">Confirme o email<sup>*</sup></label>
                            <input type="text" id="11" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label for="12">Password</label>
                            <input type="text" id="12" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label for="13">Mudar o password<sup>*</sup></label>
                            <input type="text" id="13" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label for="14">Confirme o password<sup>*</sup></label>
                            <input type="text" id="14" placeholder="Do something"/>
                        </div>
                    </div>
                    <button className="btn info-clinic__btn">
                        <span>Guardar</span>
                    </button>
                </form>
            </section>
        );
    }
});


module.exports = MyInfoComponent;
