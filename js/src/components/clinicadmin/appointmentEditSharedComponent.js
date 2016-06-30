var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
var moment = require('moment');
import Calendar from './calendar.js'
import{setValueToState, renderOption, renderValue} from './utils.js'

var AppointmentEditSharedComponent = React.createClass({


    getInitialState: function () {
        return {}
    },

    render: function () {
        return (

            <form className="appointment-form">
                <a classNameName="add-edit" onClick={this.props.handleAddClick}>
                    <i className="fa fa-plus" aria-hidden="true"></i>
                    <span>Hide novo marcação</span>
                </a>
                <fieldset>
                    <legend className="appointment-form__title header-form">Identificação
                        <span>pessoal e contactos</span>
                    </legend>
                    <div className="appointment-form-container">
                        <div className="appointment-form-block appointment-form-block-left">

                            <div className="appointment-form__item">
                                <label htmlFor="1">Nome completo</label>
                                <input type="text" id="1"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="2">Morada</label>
                                <input type="text" id="2"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="3">Numero utente
                                    <br/>de saúde</label>
                                <input type="text" id="3"/>
                            </div>
                        </div>

                        <div className="appointment-form-block appointment-form-block-right">
                            <div className="appointment-form__item">
                                <label htmlFor="4">Data nascimento</label>

                                <div className="date-block">
                                    <input type="text" id="4"/>
                                    <input type="text"/>
                                    <input type="text"/>
                                </div>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="5">Contacto telefónico</label>
                                <input type="text" id="5"/>
                            </div>
                            <div className="appointment-form__item">
                                <label htmlFor="6">Email</label>
                                <input type="text" id="6"/>
                            </div>
                        </div>
                    </div>
                </fieldset>

                <fieldset>
                    <legend className="appointment-form__title header-form">Pedido de marcação
                        <span>(consulta, exame)</span></legend>
                    <div className="appointment-form-container">

                        <div className="appointment-form-block appointment-form-block-left">

                            <div className="appointment-form-options">
                                <div className="appointment-form__item">
                                    <input type="checkbox" id="check4" name="appointment-form-checkbox"/>
                                    <label htmlFor="check4">1º consulta</label>
                                </div>
                                <div className="appointment-form__item">
                                    <input type="checkbox" id="check5" name="appointment-form-checkbox"/>
                                    <label htmlFor="check5">Subsequente</label>
                                </div>
                            </div>
                            <div className="appointment-form__item">
                                <label>Nome do médico<sup>*</sup></label>

                                <Select ref="stateSelect"
                                        options={this.props.optionsSpec}
                                        optionRenderer={renderOption.bind(this)}
                                        value={this.state.speciality_id}
                                        onChange={setValueToState.bind(this, 'speciality_id')}
                                        valueRenderer={renderValue.bind(this)}
                                        searchable={this.state.searchable}
                                        placeholder="especialidad"/>


                            </div>
                            <div className="appointment-form__item">
                                <label>Especialidade</label>


                                <Select ref="stateSelect"
                                        options={this.props.optionsSpec}
                                        optionRenderer={renderOption.bind(this)}
                                        value={this.state.speciality_id}
                                        onChange={setValueToState.bind(this, 'speciality_id')}
                                        valueRenderer={renderValue.bind(this)}
                                        searchable={this.state.searchable}
                                        placeholder="especialidad"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="7">Obcervações</label>
                                <textarea id="7"></textarea>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="8">Seguro / Subsistema</label>
                                <input type="text" id="8"/>
                            </div>

                            <div className="appointment-form__item">
                                <label htmlFor="9">Numero de cartão</label>
                                <input type="text" id="9"/>
                            </div>

                            <div className="appointment-form__item">
                                <label>Cliente chegou</label>

                                <div className="appointment-form-options">
                                    <div className="appointment-form__item">
                                        <input type="radio" id="radio41" name="appointment-form-checkbox"
                                               checked/>
                                        <label htmlFor="radio41">Sim</label>
                                    </div>
                                    <div className="appointment-form__item">
                                        <input type="radio" id="radio51" name="appointment-form-checkbox"/>

                                        <label htmlFor="radio51" className="negative">Não</label>
                                    </div>
                                </div>
                            </div>

                        </div>
                        <div className="appointment-form-block appointment-form-block-right">
                            <Calendar selectDate={this.selectDate}
                                      doctorData={this.props.data}
                                      selected={moment().startOf("day")}/>
                        </div>
                    </div>


                </fieldset>

                <button className="btn appointment-form__btn">
                    <span>Marcar</span>
                </button>
            </form>
        );
    }
});

module.exports = AppointmentEditSharedComponent;