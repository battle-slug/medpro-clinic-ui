var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {setMyClinicInfo, setMyInfoEditFlag, setWrongFieldsInMyClinicInfo, setOptionsIns, setMyUserInfo} from './actions.js'

var ImageName = React.createClass({
    render: function () {
        return (<span className="upload-image__file-name"><i className="fa fa-picture-o"
                                                             aria-hidden="true"></i>{this.props.logoName}</span>)
    }

});


function intersperse(arr, sep) {
    if (arr.length === 0) {
        return [];
    }
    return arr.slice(1).reduce(function (xs, x, i) {
        return xs.concat([sep, x]);
    }, [arr[0]]);
}


var MyInfoComponent = React.createClass({

    getInsuranceCompanies: function (callback) {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        $.ajax({
            url: "/api/inscompanies",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
            },
            type: 'GET',
            cache: false,
            success: function (data) {
                var options = [];
                for (var i = 0; i < data.length; i++) {
                    options.push(new option(data[i].company_id, data[i].name))
                }
                ;
                callback(setOptionsIns(options));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(xhr, status, err);
            }.bind(this)
        });
    },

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
                this.props.dispatch(setMyClinicInfo(data.clinic));
                this.props.dispatch(setMyUserInfo(data.user));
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
    //    this.getInsuranceCompanies(this.props.dispatch);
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

        return (
            <section>
                <section className="info-clinic info-clinic-general-block">
                    <h2 className="info-clinic__title header-form">General information</h2>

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
                        width="100%"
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


    getInitialState: function () {
        return ({
            searchable: true,
            selectSpecValue: undefined,
            multi: true,
            selectedSpecs: [],
            insCompList: [],
            selectedIns: []
        })
    },

    updateSpecValue: function (fieldName, newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.props.clinicInfo[fieldName], tempValue, fieldName)) {
            this.setState(this.state);
        } else {
            var optionName = this.getOptionName(tempValue, fieldName);
            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue,
                specName: optionName
            } : {company_id: tempValue, name: optionName};

            var tempMyInfo = (JSON.parse(JSON.stringify(this.props.clinicInfo)));
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInMyClinicInfo)));

            tempFieldsState[fieldName + "Wrong"] = false;
            tempMyInfo[fieldName].push(newOption);

            this.props.dispatch(setWrongFieldsInMyClinicInfo(tempFieldsState));
            this.props.dispatch(setMyClinicInfo(tempMyInfo))

        }
    },

    getOptionName: function (id, mode) {
        if (mode === "specialities") {
            for (var i = 0; i < this.props.optionsSpec.length; i++) {
                if (this.props.optionsSpec[i].value === id) {
                    return this.props.optionsSpec[i].label;
                }
            }
        } else {
            for (var i = 0; i < this.props.optionsIns.length; i++) {
                if (this.props.optionsIns[i].value === id) {
                    return this.props.optionsIns[i].label;
                }
            }
        }
    },

    deleteSelectedOption: function (id, mode) {

        var toDelete = mode === "specialities" ? (JSON.parse(JSON.stringify(this.props.clinicInfo.specialities))) : (JSON.parse(JSON.stringify(this.props.clinicInfo.insuranceCompanies)));
        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        var tempData = (JSON.parse(JSON.stringify(this.props.clinicInfo)));
        tempData[mode] = selectedOptions;
        this.props.dispatch(setMyClinicInfo(tempData));
        if (selectedOptions.length === 0) {
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInMyClinicInfo)));
            tempFieldsState[mode + "Wrong"] = true;
            this.props.dispatch(setWrongFieldsInMyClinicInfo(tempFieldsState));
        }
    },

    deleteFromArrayById: function (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "company_id";
        var i = 0;
        while (i < array.length) {
            if (array[i][fieldName] === id) {
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    valueExists (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "company_id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] === id) return true
        }
        return false
    },

    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) return;
        var deleteSelectedSpec = this.deleteSelectedOption;
        var specNodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.company_id;
            var name = mode === "specialities" ? option.specName : option.name;
            return (<div className="chosen-specs__item" key={id}>
                <span>{name}</span><span className="Select-clear-zone"
                                         onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
            </div>);
        });
        return <div className="chosen-specs">{specNodes}</div>;
    },

    onFileChange: function (e) {
        e.target.files[0].size > 200000 ? this.setState({
            logoName: "Sorry, file size should not exceed 200 kb"
        }) :
            this.setState({
                logoName: e.target.files[0].name,
                logoFile: e.target.files[0]
            })
    },


    addFieldToMyInfo(fieldName, event) {
        console.log(fieldName, event.target.value);
        if (fieldName === 'kids' || fieldName === 'home') {
            var value = event.target.checked;
        }
        else if (fieldName === 'stateName') {
            var value;
            event.target.checked ? value = 'ACTIVE' : 'inactive'
        }
        else {
            console.log("else", fieldName, event.target.value);
            var value = event.target.value;
            this.checkValue(fieldName, event.target.value.trim());
        }

        if (this.props.data.doctorprofile_id == undefined) {
            var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
            tempNewDoctor[fieldName] = value;
            this.props.dispatch(setNewDoctor(tempNewDoctor));
        }
        else {
            var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
            tempEditDoctor[fieldName] = value;

            this.props.dispatch(setDoctorEdit(tempEditDoctor));
        }
    },

    addFieldToMyUser(fieldName, event) {
        console.log(fieldName, event.target.value);
        if (fieldName === 'kids' || fieldName === 'home') {
            var value = event.target.checked;
        }
        else if (fieldName === 'stateName') {
            var value;
            event.target.checked ? value = 'ACTIVE' : 'inactive'
        }
        else {
            console.log("else", fieldName, event.target.value);
            var value = event.target.value;
            this.checkValue(fieldName, event.target.value.trim());
        }

        if (this.props.data.doctorprofile_id == undefined) {
            var tempNewDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
            tempNewDoctor[fieldName] = value;
            this.props.dispatch(setNewDoctor(tempNewDoctor));
        }
        else {
            var tempEditDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
            tempEditDoctor[fieldName] = value;

            this.props.dispatch(setDoctorEdit(tempEditDoctor));
        }
    },

    render: function () {
        var redText = {
            color: 'red'
        };

        var redBorder = {
            color: 'red',
            border: '1px solid red'

        };
        return (

            <section className="modal-info-clinic">
                <form className="modal-form">
                    <a className="add-edit cancel" onClick={this.props.handleEditClick}>
                        <i className="fa fa-close" aria-hidden="true"></i>
                        <span>Fechar forma e acabar mudanças</span>
                    </a>
                    <fieldset>
                        <legend className="modal-form__title header-form">General information</legend>
                        <div className="modal-form__item full-width">
                            <label htmlFor="1">Escreve o nome</label>
                            <input type="text" id="1" placeholder="Nome" value={this.props.clinicInfo.commercial_name}/>
                        </div>
                        <div className="modal-form__item full-width">
                            <label htmlFor="2">Endereço</label>
                            <input type="text" id="2" placeholder="Escreve a morada"
                                   value={this.props.clinicInfo.address}/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="3">Telefone</label>
                            <input type="text" id="3" placeholder="Escreve o telefone"
                                   value={this.props.clinicInfo.phone}/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="4">NIF</label>
                            <input type="text" id="4" placeholder="Escreve o NIF" value={this.props.clinicInfo.nif}/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="5">Contacto email</label>
                            <input type="text" id="5" placeholder="Escreve o email principal"
                                   value={this.props.clinicInfo.email}/>
                        </div>
                        <div className="modal-form__item modal-form__image">
                            <label>Logotipo</label>
                            <img src={'/resources/pics/' + this.props.clinicInfo.image + '.png'} alt="Imagem" width="70"
                                 height="70"/>

                            <div className="upload-image">
                                <input type="file" id="6" accept="image/gif, image/jpeg, image/png"
                                       onChange={this.onFileChange}/>
                                <label htmlFor="6">
                                    <i className="fa fa-pencil" aria-hidden="true"></i>Escolher
                                    imagem</label>{this.state.logoName === undefined ? "" :
                                <ImageName logoName={this.state.logoName}/>}
                            </div>
                        </div>

                        <div className="modal-form__item">
                            <label>Especialidades</label>
                            <Select ref="stateSelect"
                                    value={undefined}
                                    options={this.props.optionsSpec}
                                    onChange={this.updateSpecValue.bind(this, "specialities")}
                                    searchable={true}
                                    placeholder="enter speciality"

                                />

                            {this.props.clinicInfo.specialities === undefined || this.props.clinicInfo.specialities === null || this.props.clinicInfo.specialities.length === 0 ?
                                <div className="chosen-specs" style={redText}>No
                                    specialities
                                    chosen</div> : this.renderSelectedOptions("specialities", this.props.clinicInfo.specialities)}


                        </div>
                        <div className="modal-form__item">
                            <label>Seguro</label>
                            <Select ref="stateSelect"
                                    value={undefined}
                                    options={this.props.optionsIns}
                                    onChange={this.updateSpecValue.bind(this, "insuranceCompanies")}
                                    searchable={true}
                                    placeholder="enter insurance company"

                                />


                            {this.props.clinicInfo.insuranceCompanies === undefined || this.props.clinicInfo.insuranceCompanies === null || this.props.clinicInfo.insuranceCompanies.length === 0 ?
                                <div className="chosen-specs" style={redText}>No
                                    insurance companies
                                    chosen</div> : this.renderSelectedOptions("insuranceCompanies", this.props.clinicInfo.insuranceCompanies)}
                        </div>
                        <div className="modal-form__item full-width">
                            <label htmlFor="7">Informação</label>
                            <textarea id="7" value={this.props.clinicInfo.description}></textarea>
                        </div>
                        <div className="modal-form__item full-width">
                            <label htmlFor="8">Hórario</label>
                            <input type="text" id="8" placeholder="Escreve o hórario da clinica"
                                   value={this.props.clinicInfo.schedule}/>
                        </div>

                    </fieldset>
                    <fieldset>
                        <legend className="modal-form__title header-form">Аuthorization information</legend>

                        <div className="modal-form__item">
                            <label htmlFor="10">Mudar o email<sup>*</sup></label>
                            <input type="text" id="10" placeholder="Do something" value={this.props.userInfo.email}/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="11">Confirme o email<sup>*</sup></label>
                            <input type="text" id="11" placeholder="Do something" value={this.props.userInfo.email}/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="12">Password</label>
                            <input type="text" id="12" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="13">Mudar o password<sup>*</sup></label>
                            <input type="text" id="13" placeholder="Do something"/>
                        </div>
                        <div className="modal-form__item">
                            <label htmlFor="14">Confirme o password<sup>*</sup></label>
                            <input type="text" id="14" placeholder="Do something"/>
                        </div>

                    </fieldset>
                    <button className="btn info-clinic__btn">
                        <span>Guardar</span>
                    </button>
                    <a className="terms">Termos e condições do MedPRO</a>
                </form>
            </section>
        );
    }
});


module.exports = MyInfoComponent;
