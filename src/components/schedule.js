var React = require('react');
var Link = require('react-router').Link;
import Calendar from './calendar.js'
import {mapStateToProps} from './mapstatetoprops.js'
var connect = require('react-redux').connect;
var Select = require('react-select');
var moment = require('moment');
import SpecialityList from './specialitylist.js'


var SimilarClinics = React.createClass({
    render: function () {
        var selectSimilar = this.props.selectSimilar;
        var selectUseMain = this.props.selectUseMain;
        var similarNodes = this.props.data.map(function (similarSchedule) {
            return (
                <div className="row" key={similarSchedule.clinic.id.clinic_id+'_'+similarSchedule.clinic.id.doctor_id}>
                    <div><input type="radio" name="clinica"
                                id={similarSchedule.clinic.id.clinic_id+'_'+similarSchedule.clinic.id.doctor_id}
                                onClick={selectSimilar.bind(null, similarSchedule)}/><label
                        htmlFor={similarSchedule.clinic.id.clinic_id+'_'+similarSchedule.clinic.id.doctor_id}>{similarSchedule.clinic.commercial_name}
                        -
                        {similarSchedule.specialityName} -
                        {similarSchedule.doctor.firstName} {similarSchedule.doctor.lastName},
                        price: {similarSchedule.clinic.price.toFixed(2) + ' €'}</label></div>
                    <div>{moment(similarSchedule.freeDate).format("dddd, MMMM Do YYYY, hh:mm")}</div>
                </div>
            );
        });
        return (<div className="clinica-container">
            <div className="row">
                <div><input type="radio" name="clinica"
                            id='useMain' defaultChecked onClick={selectUseMain}/><label
                    htmlFor='useMain'>Choose another date and time for current doctor</label></div>
                <div></div>
            </div>
            {similarNodes}</div> )
    }

});

var ScheduleContainer = React.createClass({

    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        clearable: React.PropTypes.bool
    },

    getInitialState: function () {
        return ({
            searchable: false,
            clearable: false,
            clinic: {},
            firstConsultation: true,
            similarSchedules: [],
            specName: this.props.specName,
            doctor: this.props.doctor,
            agreed: false
        })
    },

    mapForSelect: function (data) {

        function option(value, label, clin) {
            this.value = value;
            this.label = label;
            this.data = clin;
        }

        var clinic = {}
        var clinicsSelect = []
        for (var i = 0; i < data.length; i++) {
            var opt = new option(data[i].id.clinic_id, data[i].commercial_name, data[i]);
            clinicsSelect.push(opt);
            if (this.props.clinic !== undefined && this.props.clinic !== null && opt.value === this.props.clinic.clinic_id) {
                clinic = data[i]
            }
        }
        this.setState(
            {
                clinicsSelect: clinicsSelect,
                clinic_id: this.props.clinic == undefined || this.props.clinic == null ? {} : this.props.clinic.clinic_id,
                clinic: clinic,
                price: clinic.price

            }
        )

    },

    renderOption: function (option) {
        return <span style={{ color: '#add2af' }}>{option.label} </span>;
    },


    renderValue: function (option) {
        return <strong style={{ color: '#add2af' }}>{option.label}</strong>;
    },


    updateValue (newValue) {
        var clinic = {}
        for (var i = 0; i < this.state.clinicsSelect.length; i++) {
            if (this.state.clinicsSelect[i].value == newValue) {
                clinic = this.state.clinicsSelect[i].data
                break
            }
        }
        this.setState({
            clinic_id: newValue,
            clinic: clinic,
            dateTime: undefined,
            hour: undefined,
            specName: this.props.specName,

            clinicWrong: false
        });
    },

    componentDidMount: function () {
        this.mapForSelect(this.props.doctor.clinics)
    },

    selectSimilar: function (similarSchedule) {
        this.setState({
            similarClinic: similarSchedule.clinic,
            doctor: similarSchedule.doctor,
            similarDateTime: moment(similarSchedule.freeDate),
            similarEndTime: moment(similarSchedule.endDate)
        })
    },

    selectUseMain: function () {
        this.setState({
            doctor: this.props.doctor,
            specName: this.props.specName,
            similarDateTime: undefined,
            similarClinic: undefined,

        })
    },

    selectDate: function (dateTime, endTime) {
        this.setState({dateTime: dateTime, endTime: endTime})
    },

    loadSimilars: function (date) {

        $.ajax({
            url: "/api/alike/schedule?doctor=" + this.props.doctor.doctor_id + "&clinic=" + this.state.clinic_id + "&speciality=" + this.props.specialityId + "&date=" + date,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({similarSchedules: data})
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
            }.bind(this)
        });
    },

    onChangeName: function (event) {
        this.setState({name: event.target.value})
    },

    onChangePhone: function (event) {
        var value = event.target.value.trim();
        this.setState({phone: value})
    },

    onChangeAddress: function (event) {
        var value = event.target.value.trim();
        this.setState({address: value})
    },

    onChangeInsuraceNumber: function (event) {
        var value = event.target.value.trim();
        this.setState({insuranceNumber: value})
    },

    onChangeBirthDay: function (event) {
        var value = event.target.value.trim();
        this.setState({birthDay: value})
    },

    onChangeBirthMonth: function (event) {
        var value = event.target.value.trim();
        this.setState({birthMonth: value})
    },

    onChangeBirthYear: function (event) {
        var value = event.target.value.trim();
        this.setState({birthYear: value})
    },

    onChangeEmail: function (event) {
        var value = event.target.value.trim();
        this.setState({email: value})
    },

    onChangeConsulta: function (event) {
        event.target.id === 'subsequente' ? this.setState({firstConsultation: false}) : this.setState({firstConsultation: true})
    },

    onChangeObcervacoes: function (event) {
        var value = event.target.value.trim();
        this.setState({obcervacoes: value})
    },

    onChangeAgree: function (event) {
        this.setState({agreed: event.target.checked})
        console.log("Agreed:", event.target.checked)
    },

    onClickMarcar: function () {
        var date = moment([this.state.birthYear, this.state.birthMonth - 1, this.state.birthDay]);
        if (!date.isValid() || date.isAfter(moment())) {
            this.setState({birthDateWrong: true})
        }
        else {
            this.setState({birthDateWrong: false})
        }
        if (this.state.name === undefined || this.state.name === '' || this.state.name === null) {
            this.setState({nameWrong: true})
        }
        else {
            this.setState({nameWrong: false})
        }
        if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(this.state.phone)) {
            this.setState({phoneWrong: true})
        }
        else {
            this.setState({phoneWrong: false})
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.email)) {
            this.setState({emailWrong: true})
        }
        else {
            this.setState({emailWrong: false})
        }
        if (this.state.dateTime === undefined && this.state.similarDateTime) {
            this.setState({dateWrong: true})
        }
        else {
            this.setState({dateWrong: false})
        }
        if ((this.state.clinic_id === undefined || this.state.clinic_id === null) && this.state.similarClinic === undefined) {
            this.setState({clinicWrong: true})
        }
        else {
            this.setState({clinicWrong: false})
        }

        var insurNumber = this.state.insuranceNumber.replace(new RegExp("[^0-9]",'g') ,"");

        if (this.state.agreed && !this.state.birthDateWrong && !this.state.nameWrong && !this.state.phoneWrong && !this.state.emailWrong && !this.state.dateWrong && !this.state.clinicWrong) {
            var appointment = {
                "startTime": this.state.similarDateTime !== undefined ? this.state.similarDateTime.format("YYYY-MM-DD-HH:mm:ss") : this.state.dateTime.format("YYYY-MM-DD-HH:mm:ss"),
                "endTime": this.state.similarEndTime !== undefined ? this.state.similarEndTime.format("YYYY-MM-DD-HH:mm:ss") : this.state.endTime.format("YYYY-MM-DD-HH:mm:ss"),
                "firstConsultation": this.state.firstConsultation,
                "clinic_id": this.state.similarClinic !== undefined ? this.state.similarClinic.id.clinic_id : this.state.clinic_id,
                "doctor_id": this.state.doctor.doctor_id,
                "obcervacoes": this.state.obcervacoes,
                "patient": {
                    "patientEmail": this.state.email,
                    "patientName": this.state.name,
                    "patientPhone": this.state.phone,
                    "patientAddress": this.state.address,
                    "insuranceNumber": insurNumber,
                    "birthDate": moment([this.state.birthYear, this.state.birthMonth - 1, this.state.birthDay]).format("YYYY-MM-DD-HH:mm:ss"),
                }
            }
            $.ajax({
                url: "/api/schedule_appointment",
                dataType: 'json',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json'
                },
                type: 'POST',
                data: JSON.stringify(appointment),
                success: function(data) {
                    this.setState({data: data});
                    this.context.history.pushState(null, '/scheduling_successful')
                }.bind(this),
                error: function(xhr, status, err) {
                    console.error(this.props.url, status, err.toString());
                }.bind(this)
            });
        }


    },

    render: function () {
        console.log("THIS CLINIC_ID", this.state.clinic_id);

        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };

        return (
            <div id="div_marcar_consulta" className="brd">
                <div className="header">
                    <div className="comment">* campos obrigatorios</div>
                    <div className="title">Marcar consulta</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div className="identificacao">
                    <h2><b>1. Identificação</b> pessoal e contactos</h2>

                    <div className="container">
                        <div className="column1">
                            <div><label htmlFor="nome" style={this.state.nameWrong?redText:{}}>Nome completo
                                *</label><input type="text" name="nome"
                                                id="nome"
                                                onChange={this.onChangeName}
                                                style={this.state.nameWrong?redBorder:{}}></input>
                            </div>

                            <div><label htmlFor="marada">Marada</label><input type="text" name="marada"
                                                                              id="marada"
                                                                              onChange={this.onChangeAddress}></input>
                            </div>
                            <div><label htmlFor="numero">Numero utente<br/>de saúde *</label><input type="text"
                                                                                                    name="numero"
                                                                                                    id="numero"
                                                                                                    onChange={this.onChangeInsuraceNumber}></input>
                            </div>
                        </div>
                        <div className="column2">
                            <div><label htmlFor="data" style={this.state.birthDateWrong?redText:{}}>Data
                                nascimento</label>

                                <div><input type="text" name="day" placeholder="Dia" onChange={this.onChangeBirthDay}
                                            style={this.state.birthDateWrong?redBorder:{}}/>-<input
                                    type="text"
                                    name="month"
                                    placeholder="Mes" onChange={this.onChangeBirthMonth}
                                    style={this.state.birthDateWrong?redBorder:{}}></input>-<input
                                    type="text" name="year" placeholder="Ano" onChange={this.onChangeBirthYear}
                                    style={this.state.birthDateWrong?redBorder:{}}></input>
                                </div>
                            </div>
                            <div><label htmlFor="phone" style={this.state.phoneWrong?redText:{}}>Contacto telefónico
                                *</label><input type="text" name="phone"
                                                id="phone"
                                                onChange={this.onChangePhone}
                                                style={this.state.phoneWrong?redBorder:{}}></input>
                            </div>
                            <div><label htmlFor="email" style={this.state.emailWrong?redText:{}}>E-mail *</label><input
                                type="text" name="email"
                                id="email"
                                onChange={this.onChangeEmail} style={this.state.emailWrong?redBorder:{}}></input>
                            </div>
                        </div>


                    </div>
                </div>

                <div className="pedido">
                    <h2><b>2. Pedido de marcação</b> (consulta, exame)</h2>

                    <div className="container">
                        <div className="column1">
                            <div><label></label>

                                <div>
                                    <input type="radio" name="radio1" id="consulta1" defaultChecked
                                           onChange={this.onChangeConsulta}></input><label htmlFor="consulta1">1º
                                    consulta</label>
                                    <input type="radio" name="radio1" id="subsequente"
                                           onChange={this.onChangeConsulta}></input><label
                                    htmlFor="subsequente">Subsequente</label>
                                </div>
                            </div>
                            <div><label>Especialidade *</label>

                                <div className="especialidade">{this.props.specName}</div>
                            </div>
                            <div><label htmlFor="marada">Clinica *</label>

                                <div>
                                    <Select ref="stateSelect"
                                            options={this.state.clinicsSelect}
                                            optionRenderer={this.renderOption}
                                            value={this.state.clinic_id}
                                            onChange={this.updateValue}
                                            valueRenderer={this.renderValue}
                                            searchable={this.state.searchable}
                                            clearable={this.state.clearable}
                                            placeholder="Choose clinic to see schedule"/>
                                </div>
                            </div>
                            <div><label>PREÇO por consulta</label>

                                <div
                                    className="price">{this.state.clinic.price == undefined ? null : this.state.clinic.price.toFixed(2) + ' €'}</div>
                            </div>
                            <div><label htmlFor="numero">Obcervações</label><textarea
                                onChange={this.onChangeObcervacoes}></textarea></div>
                            <div><label htmlFor="numero">Seguro / Subsistema</label><input type="text" name="numero"
                                                                                           id="numero"></input></div>
                            <div><label htmlFor="numero">Numero de cartão</label><input type="text" name="numero"
                                                                                        id="numero"></input></div>
                        </div>
                        <div className="column2">
                            <Calendar selectDate={this.selectDate} loadSimilars={this.loadSimilars}
                                      doctor_id={this.props.doctor.doctor_id} clinic_id={this.state.clinic_id}
                                      selected={moment().startOf("day")}/>
                        </div>

                    </div>
                    <h3><b>MEDPro oferece consulta vasia em outras clínicas</b> (verificar se você quer escolher uma
                        clínica)</h3>

                    <SimilarClinics selectSimilar={this.selectSimilar} selectUseMain={this.selectUseMain}
                                    data={this.state.similarSchedules}/>
                </div>

                <div className="confirmacao">
                    <h2><b>3. Confirmação</b> e outros informações</h2>

                    <h3><b>A sua escolha é</b></h3>

                    <div className="person">
                        <Link to={`/doctors/${this.state.doctor.doctor_id}`}><img
                            src={'/resources/pics/' + this.state.doctor.image + '.png'}
                            className="photo_circular"/></Link>

                        <div>
                            <div className="name"><Link
                                to={`/doctors/${this.state.doctor.doctor_id}`}>{this.state.doctor.firstName} {this.state.doctor.lastName}</Link>
                            </div>
                            <div className="specs">{this.state.specName}</div>
                            <div className="price">Preço por consulta</div>
                            <div className="price">
                                <span>{this.state.similarClinic !== undefined ? this.state.similarClinic.price.toFixed(2) + ' €' : this.state.clinic.price == undefined ? null : this.state.clinic.price.toFixed(2) + ' €'}</span>
                            </div>
                        </div>
                        <div className="additional">
                            <div>
                                <div style={this.state.clinicWrong?redText:{}}>Clinica</div>
                                <div
                                    style={this.state.clinicWrong?redText:{}}>{this.state.similarClinic === undefined ? this.state.clinic.commercial_name : this.state.similarClinic.commercial_name}</div>
                            </div>
                            <div>
                                <div style={this.state.clinicWrong?redText:{}}>Address</div>
                                <div
                                    style={this.state.clinicWrong?redText:{}}>{this.state.similarClinic === undefined ? this.state.clinic.address : this.state.similarClinic.address}</div>
                            </div>
                            <div>
                                <div style={this.state.dateWrong?redText:{}}>Hora escolhida</div>
                                <div
                                    style={this.state.dateWrong?redText:{}}>{this.state.similarDateTime !== undefined ? this.state.similarDateTime.format('MMMM Do YYYY, HH:mm') : this.state.dateTime === undefined ? "Date not selected" : this.state.dateTime.format('MMMM Do YYYY, HH:mm')}</div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="agree">
                    <div><input type="checkbox" id="agr" onChange={this.onChangeAgree}></input><label htmlFor="agr">Li
                        e
                        aceito os <Link to="#">termos
                            e
                            condições</Link> do MedPRO</label></div>
                    {this.state.agreed ? <button onClick={this.onClickMarcar}>Confirmar marcação</button> : null}
                </div>
            </div>
        )
    }
});

ScheduleContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Schedule = connect(mapStateToProps)(ScheduleContainer);


module.exports = Schedule;