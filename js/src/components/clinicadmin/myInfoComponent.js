var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
import {setMyClinicInfo, setMyInfoEditFlag, setWrongFieldsInMyClinicInfo, setWrongFieldsInMyUserInfo, setOptionsIns, setMyUserInfo, setOptionsRegions} from './actions.js'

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
                    options.push(new option(data[i].id, data[i].name))
                }
                ;
                callback(setOptionsIns(options));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(xhr, status, err);
            }.bind(this)
        });
    },

    getRegions: function (callback) {

        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        $.ajax({
            url: "/api/regions/",
            dataType: 'json',
            cache: false,
            success: function (data) {
                var optionsReg = [];
                for (var i = 0; i < data.length; i++) {
                    var opt = new option(data[i].district_id + data[i].distName, data[i].distName + ":", '#666666');
                    opt.disabled = true;
                    optionsReg.push(opt);
                    var regs = data[i].regions;
                    for (var j = 0; j < regs.length; j++) {
                        var opt = new option(regs[j].region_id, "-" + regs[j].regName, '#6BB476');

                        optionsReg.push(opt);
                    }
                    ;
                }
                ;
                callback(setOptionsRegions(optionsReg));
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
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
                console.log("Got data", data);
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

    componentDidMount: function () {
        this.getMyInfo();
        //this.getInsuranceCompanies(this.props.dispatch);
        this.getRegions(this.props.dispatch);
    },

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
            <section className="form form--info-page">
                <section>
                    <h2 className="form__header">General information</h2>

                    <div className="form__item">
                        <span className="form__label">Nome completo</span>
                        <span className="form__value">{this.props.ClinicInfo.commercial_name}</span>
                    </div>
                    <div className="form__item">
                        <span className="form__label">Morada</span>
                        <span className="form__value">{this.props.ClinicInfo.address}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">NIF</span>
                        <span className="form__value">{this.props.ClinicInfo.nif}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Email</span>
                        <span className="form__value">{this.props.ClinicInfo.email}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Contacto telefónico</span>
                        <span className="form__value">{this.props.ClinicInfo.phone}</span>
                    </div>

                    <div className="form__item form__item--image form__item--image-logo">
                        <span className="form__label">Logotipo</span>
                        <span className="no-image">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>
                        <img className="invisible" src={'/images/clinic/' + this.props.ClinicInfo.image + '.png'} alt="Imagem" width="70"
                             height="70"/>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Informação</span>

                        <p className="form__value form__value--info">{this.props.ClinicInfo.description}</p>
                    </div>
                    <div className="form__item">
                        <span className="form__label">Hórario</span>
                        <span className="form__value">{this.props.ClinicInfo.schedule}</span>
                    </div>

                    <div className="map">
                      <iframe
                          src={"https://www.google.com/maps/embed/v1/place?key=AIzaSyDZfQSO6WYiBPXi2ouQ6cmzu7JY8P95hQM&q="+encodeURIComponent(this.props.ClinicInfo.address)}
                          allowFullScreen>
                      </iframe>
                    </div>
                </section>

                <section>

                    <div className="form__item">
                        <span className="form__label">Liste das especialidades</span>
                        <span
                            className="form__value">{this.renderArrayToString(this.props.ClinicInfo.specialities, "specName")}</span>
                    </div>

                    <div className="form__item">
                        <span className="form__label">Liste das seguradores</span>
                            <span
                                className="form__value">{this.renderArrayToString(this.props.ClinicInfo.insuranceCompanies, "name")}</span>
                    </div>
                </section>
                <button className="btn form__btn" onClick={this.props.handleEditClick}>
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
        if (tempValue === 'all' || this.valueExists(this.props.ClinicInfo[fieldName], tempValue, fieldName)) {
            this.setState(this.state);
        } else {
            var optionName = this.getOptionName(tempValue, fieldName);
            var newOption = fieldName === "specialities" ? {
                speciality_id: tempValue,
                specName: optionName
            } : {id: tempValue, name: optionName};

            var tempMyInfo = (JSON.parse(JSON.stringify(this.props.ClinicInfo)));
            var tempFieldsState = (JSON.parse(JSON.stringify(this.props.wrongFieldsInMyClinicInfo)));

            tempFieldsState[fieldName + "Wrong"] = false;
            tempMyInfo[fieldName].push(newOption);

            this.props.dispatch(setWrongFieldsInMyClinicInfo(tempFieldsState));
            this.props.dispatch(setMyClinicInfo(tempMyInfo))

        }
    },

    updateRegion: function (value) {
        var tempMyInfo = JSON.parse(JSON.stringify(this.props.ClinicInfo));
        var regName = this.getOptionName(value, 'regions');
        tempMyInfo.regions = {region_id: value, regName: regName};
        this.props.dispatch(setMyClinicInfo(tempMyInfo))
    },

    getOptionName: function (id, mode) {

        switch (mode) {

            case 'specialities':
                for (var i = 0; i < this.props.optionsSpec.length; i++) {
                    if (this.props.optionsSpec[i].value === id) {
                        return this.props.optionsSpec[i].label;
                    }
                }
            case 'insuranceCompanies':
                for (var i = 0; i < this.props.optionsIns.length; i++) {
                    if (this.props.optionsIns[i].value === id) {
                        return this.props.optionsIns[i].label;
                    }
                }
            case 'regions':
                for (var i = 0; i < this.props.optionsRegions.length; i++) {
                    if (this.props.optionsRegions[i].value === id) {
                        return this.props.optionsRegions[i].label;
                    }
                }
        }
    },

    deleteSelectedOption: function (id, mode) {

        var toDelete = mode === "specialities" ? (JSON.parse(JSON.stringify(this.props.ClinicInfo.specialities))) : (JSON.parse(JSON.stringify(this.props.ClinicInfo.insuranceCompanies)));
        var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

        var tempData = (JSON.parse(JSON.stringify(this.props.ClinicInfo)));
        tempData[mode] = selectedOptions;
        this.props.dispatch(setMyClinicInfo(tempData));
        if (selectedOptions.length === 0) {
            var tempFieldsState = JSON.parse(JSON.stringify(this.props.wrongFieldsInMyClinicInfo));
            tempFieldsState[mode + "Wrong"] = true;
            this.props.dispatch(setWrongFieldsInMyClinicInfo(tempFieldsState));
        }
    },

    deleteFromArrayById: function (array, id, mode) {
        var fieldName = mode === "specialities" ? "speciality_id" : "id";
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
        var fieldName = mode === "specialities" ? "speciality_id" : "id";
        for (var i = 0; i < array.length; i++) {
            if (array[i][fieldName] === id) return true
        }
        return false
    },

    renderSelectedOptions: function (mode, options) {
        if (options === undefined || options === null) return;
        var deleteSelectedSpec = this.deleteSelectedOption;
        var specNodes = options.map(function (option) {
            var id = mode === "specialities" ? option.speciality_id : option.id;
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

    validatePassword: function (value) {
        var errors = [];

        if (value.length < 8) {
            errors.push("Your password must be at least 8 characters")
        }
        if (value.search(/[a-z]/i) < 0) {
            errors.push("Your password must contain at least one letter.")
        }
        if (value.search(/[0-9]/) < 0) {
            errors.push("Your password must contain at least one digit.")
        }
        if (errors.length > 0) {
            return false;
        }
        return true;
    },


    dispatchFields: function (fieldName, wrong, value, infoType) {
        var tempWrongFields = (JSON.parse(JSON.stringify(this.props['wrongFieldsInMy' + infoType])));
        tempWrongFields[fieldName + 'Wrong'] = wrong;
        var tempInfoFields = (JSON.parse(JSON.stringify(this.props[infoType])));
        tempInfoFields[fieldName] = value;
        switch (infoType) {
            case 'UserInfo':
                this.props.dispatch(setWrongFieldsInMyUserInfo(tempWrongFields));
                this.props.dispatch(setMyUserInfo(tempInfoFields));
                break;
            case 'ClinicInfo':
                this.props.dispatch(setWrongFieldsInMyClinicInfo(tempWrongFields));
                this.props.dispatch(setMyClinicInfo(tempInfoFields));
                break;
        }
    },


    addFieldToInfo(fieldName, infoType, event) {
        var value = event.target.value;

        switch (fieldName) {

            case 'schedule':
                if (value.length < 5) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'address':
                if (value.length < 1) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'commercial_name':

                if (value.length < 1) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'nif':

                if (!/^[0-9]{9,9}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'phone':

                if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'email':

                if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;
            case 'emailRepeat':

                if (value != this.props.UserInfo.email) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;

            case 'currentPassword':
                this.dispatchFields(fieldName, false, value, infoType);
                break;
            case 'passwordNew':

                if (value != undefined && value.length > 0 && !this.validatePassword(value)) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;
            case 'passwordNewRepeat':

                if (value != this.props.UserInfo.passwordNew) {
                    this.dispatchFields(fieldName, true, value, infoType)
                }
                else {
                    this.dispatchFields(fieldName, false, value, infoType)
                }
                break;
            default:
                this.dispatchFields(fieldName, false, value, infoType)
                break;
        }
    },

    checkBeforeSave: function () {
        var tempClinicWrongFields = (JSON.parse(JSON.stringify(this.props.wrongFieldsInMyClinicInfo)));
        var tempUserWrongFields = (JSON.parse(JSON.stringify(this.props.wrongFieldsInMyUserInfo)));

        for (var key in tempClinicWrongFields) {
            if (tempClinicWrongFields[key]) {
                return false;
            }
        }
        for (var key in tempUserWrongFields) {
            if (tempUserWrongFields[key]) {
                return false;
            }
        }
        return true;
    },

    handleSaveButtonClick: function (event) {
        console.log("handleSaveButtonClick", event);
        event.preventDefault();
        if (!this.checkBeforeSave()) {
            var node = document.createElement("LI");
            var textnode = document.createTextNode("Error, please check entered data");
            node.appendChild(textnode);
            document.getElementById("alert-fail-messages").appendChild(node);

            var alertElement = document.getElementById("alert-fail");
            alertElement.classList.remove("invisible");
            this.setState({
                saveError: true,
                justSaved: true,
                saveMessages: ["Error, please check entered data"]
            });
            return;
        }


        var el = document.getElementById("spinner");
        el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");

        $.ajax({
            url: "/api/saveMyInfo",
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify(
                {
                    clinic: this.props.ClinicInfo,
                    user: this.props.UserInfo,
                    obcervacoes: '',
                    recaptchaResponse: ''
                }
            ),
            cache: false,
            success: function (data) {
                el.classList.add("invisible");
                console.log(data);
                var node = document.createElement("LI");
                var textnode = document.createTextNode("Clinic information saved successfully");
                node.appendChild(textnode);
                document.getElementById("alert-success-messages").appendChild(node);
                var alertElement = document.getElementById("alert-success");
                alertElement.classList.remove("invisible");
            }.bind(this),
            error: function (xhr, status, err) {
                console.log("Error", xhr, status, err);
                el.classList.add("invisible");
                for (var key in xhr.responseJSON) {
                    var node = document.createElement("LI");
                    var textnode = document.createTextNode(xhr.responseJSON[key]);
                    node.appendChild(textnode);
                    document.getElementById("alert-fail-messages").appendChild(node);
                }
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
            }.bind(this)
        });
    },

    render: function () {
        var redText = {
            color: 'red'
        };

        var redBorder = {
            boxShadow: 'inset 0 0 0 1px red'
        };
        return (
            <form className="form form--modal">
                <a className="cancel" onClick={this.props.handleEditClick}>
                    <i className="fa fa-close" aria-hidden="true"></i>
                    <span>Fechar forma e acabar mudanças</span>
                </a>
                <fieldset>
                    <legend className="form__header">General information</legend>
                    <div className="form__item form__item--full-width">
                        <label htmlFor="1"
                               style={this.props.wrongFieldsInMyClinicInfo.commercial_nameWrong?redText:{}}>Escreve
                            o nome</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.commercial_nameWrong?redBorder:{}}
                               type="text" id="1" placeholder="Nome" value={this.props.ClinicInfo.commercial_name}
                               onChange={this.addFieldToInfo.bind(this, 'commercial_name', 'ClinicInfo')}/>
                    </div>
                    <div className="form__item form__item--full-width">
                        <label htmlFor="2" style={this.props.wrongFieldsInMyClinicInfo.addressWrong?redText:{}}>Endereço</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.addressWrong?redBorder:{}} type="text"
                               id="2" placeholder="Escreve a morada"
                               value={this.props.ClinicInfo.address}
                               onChange={this.addFieldToInfo.bind(this, 'address','ClinicInfo')}/>
                    </div>
                    <div className="form__item">
                        <label htmlFor="4"
                               style={this.props.wrongFieldsInMyClinicInfo.nifWrong?redText:{}}>NIF</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.nifWrong?redBorder:{}}
                               type="text" id="4" placeholder="Escreve o NIF" value={this.props.ClinicInfo.nif}
                               onChange={this.addFieldToInfo.bind(this, 'nif','ClinicInfo')}/>
                    </div>

                    <div className="form__item">
                        <label htmlFor="3" style={this.props.wrongFieldsInMyClinicInfo.phoneWrong?redText:{}}>Telefone</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.phoneWrong?redBorder:{}} type="text"
                               id="3" placeholder="Escreve o telefone"
                               value={this.props.ClinicInfo.phone}
                               onChange={this.addFieldToInfo.bind(this, 'phone','ClinicInfo')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <ul className="form__list invisible">
                        <li className="form__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                              <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </li>
                        <li className="form__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                              <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </li>
                    </ul>

                    <div className="form__item">
                        <label htmlFor="5" style={this.props.wrongFieldsInMyClinicInfo.emailWrong?redText:{}}>Contacto
                            email</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.emailWrong?redBorder:{}} type="text"
                               id="5" placeholder="Escreve o email principal"
                               value={this.props.ClinicInfo.email}
                               onChange={this.addFieldToInfo.bind(this, 'email','ClinicInfo')}/>
                        <a className="add-new-line">Adicionar</a>
                    </div>

                    <ul className="form__list invisible">
                        <li className="form__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                              <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </li>
                        <li className="form__item">
                            <label></label>
                            <span>Email</span>
                            <a href="" className="add-new-line">
                              <i className="fa fa-trash" aria-hidden="true"></i>
                            </a>
                        </li>
                    </ul>

                    <div className="form__item">
                        <label>Region</label>
                        <Select ref="stateSelect"
                                value={this.props.ClinicInfo.regions.region_id}
                                options={this.props.optionsRegions}
                                onChange={this.updateRegion}
                                searchable={true}
                                clearable={false}
                                placeholder="enter region"/>
                    </div>

                    <div className="form__item form__item--image form__item--image-logo">
                        <label>Logotipo</label>
                        <span className="no-image">
                          <i className="fa fa-camera" aria-hidden="true"></i>
                        </span>
                        <img className="invisible" src={'/resources/pics/' + this.props.ClinicInfo.image + '.png'} alt="Imagem" width="70"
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

                    <div className="form__item">
                        <label>Especialidades</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsSpec}
                                onChange={this.updateSpecValue.bind(this, "specialities")}
                                searchable={true}
                                placeholder="enter speciality"/>

                        {this.props.ClinicInfo.specialities === undefined || this.props.ClinicInfo.specialities === null || this.props.ClinicInfo.specialities.length === 0 ?
                            <div className="chosen-specs" style={redText}>No
                                specialities
                                chosen</div> : this.renderSelectedOptions("specialities", this.props.ClinicInfo.specialities)}


                    </div>
                    <div className="form__item">
                        <label>Seguro</label>
                        <Select ref="stateSelect"
                                value={undefined}
                                options={this.props.optionsIns}
                                onChange={this.updateSpecValue.bind(this, "insuranceCompanies")}
                                searchable={true}
                                placeholder="enter insurance company"/>


                        {this.props.ClinicInfo.insuranceCompanies === undefined || this.props.ClinicInfo.insuranceCompanies === null || this.props.ClinicInfo.insuranceCompanies.length === 0 ?
                            <div className="chosen-specs" style={redText}>No
                                insurance companies
                                chosen</div> : this.renderSelectedOptions("insuranceCompanies", this.props.ClinicInfo.insuranceCompanies)}
                    </div>
                    <div className="form__item form__item--full-width">
                        <label htmlFor="7">Informação</label>
                        <textarea id="7" value={this.props.ClinicInfo.description}
                                  onChange={this.addFieldToInfo.bind(this, 'description','ClinicInfo')}></textarea>
                    </div>
                    <div className="form__item form__item--full-width">
                        <label htmlFor="8"
                               style={this.props.wrongFieldsInMyClinicInfo.scheduleWrong ? redText : {}}>Hórario</label>
                        <input style={this.props.wrongFieldsInMyClinicInfo.scheduleWrong ? redBorder : {}}
                               type="text" id="8" placeholder="Escreve o hórario da clinica"
                               value={this.props.ClinicInfo.schedule}
                               onChange={this.addFieldToInfo.bind(this, 'schedule','ClinicInfo')}/>
                    </div>

                </fieldset>
                <fieldset>
                    <legend className="form__header">Аuthorization information</legend>

                    <div className="form__item">
                        <label style={this.props.wrongFieldsInMyUserInfo.emailWrong ? redText : {}} htmlFor="10">Mudar
                            o email<sup>*</sup></label>
                        <input style={this.props.wrongFieldsInMyUserInfo.emailWrong ? redBorder : {}} type="text"
                               id="10" placeholder="Do something" value={this.props.UserInfo.email}
                               onChange={this.addFieldToInfo.bind(this, 'email','UserInfo')}/>
                    </div>
                    <div className="form__item">
                        <label style={this.props.wrongFieldsInMyUserInfo.emailRepeatWrong ? redText : {}}
                               htmlFor="11">Confirme o email<sup>*</sup></label>
                        <input style={this.props.wrongFieldsInMyUserInfo.emailRepeatWrong ? redBorder : {}}
                               type="text" id="11" placeholder="Do something"
                               value={this.props.UserInfo.emailRepeat}
                               onChange={this.addFieldToInfo.bind(this, 'emailRepeat','UserInfo')}/>
                    </div>
                    <div className="form__item">
                        <label htmlFor="12">Password</label>
                        <input type="password" id="12" placeholder="Do something"
                               onChange={this.addFieldToInfo.bind(this, 'currentPassword','UserInfo')}/>
                    </div>
                    <div className="form__item">
                        <label style={this.props.wrongFieldsInMyUserInfo.passwordNewWrong ? redText : {}}
                               htmlFor="13">Mudar o password<sup>*</sup></label>
                        <input style={this.props.wrongFieldsInMyUserInfo.passwordNewWrong ? redBorder : {}}
                               type="password" id="13" placeholder="Do something"
                               onChange={this.addFieldToInfo.bind(this, 'passwordNew','UserInfo')}/>
                    </div>
                    <div className="form__item">
                        <label style={this.props.wrongFieldsInMyUserInfo.passwordNewRepeatWrong ? redText : {}}
                               htmlFor="14">Confirme o password<sup>*</sup></label>
                        <input style={this.props.wrongFieldsInMyUserInfo.passwordNewRepeatWrong ? redBorder : {}}
                               type="password" id="14" placeholder="Do something"
                               onChange={this.addFieldToInfo.bind(this, 'passwordNewRepeat','UserInfo')}/>
                    </div>

                </fieldset>
                <button className="btn form__btn" onClick={this.handleSaveButtonClick}>
                    <span>Guardar</span>
                </button>
                <a className="terms">Termos e condições do MedPRO</a>
            </form>
        );
    }
});


module.exports = MyInfoComponent;
