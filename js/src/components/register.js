var React = require('react');
var Select = require('react-select');
var connect = require('react-redux').connect;
var Link = require('react-router').Link;
import {mapStateToProps} from './mapstatetoprops.js';


var RegisterContainer = React.createClass({
    propTypes: {
        label: React.PropTypes.string,
        searchable: React.PropTypes.bool,
        multi: React.PropTypes.bool
    },

    getInitialState()
    {
        return {
            searchable: true,
            selectSpecValue: undefined,
            multi: true,
            selectedSpecs: [],
            insCompList: [],
            selectedIns: []
        };
    },

    getBase64Image: function (imgElem) {
        var canvas = document.createElement("canvas");
        canvas.width = imgElem.clientWidth;
        canvas.height = imgElem.clientHeight;
        var ctx = canvas.getContext("2d");
        ctx.drawImage(imgElem, 0, 0);
        var dataURL = canvas.toDataURL("image/png");
        return dataURL.replace(/^data:image\/(png|jpg);base64,/, "");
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

    renderSpecValue: function (option) {
        return React.createElement(
            'strong',
            {style: {color: '#add2af'}},
            option.label
        );
    },

    renderOption: function (option) {
        return React.createElement(
            'span',
            {style: {color: option.color}},
            option.label,
            ' '
        );
    },

    getSpecName: function (specId) {
        for (var i = 0; i < this.props.optionsSpec.length; i++) {
            if (this.props.optionsSpec[i].value === specId) {
                return this.props.optionsSpec[i].label;
            }
        }
    },

    getInsName: function (insId) {
        for (var i = 0; i < this.state.insCompList.length; i++) {
            if (this.state.insCompList[i].value === insId) {
                return this.state.insCompList[i].label;
            }
        }
    },

    updateSpecValue: function (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.state.selectedSpecs, tempValue)) {

        } else {
            var specName = this.getSpecName(tempValue);
            var newSpec = {speciality_id: tempValue, specName: specName};
            var selectedSpecs = this.state.selectedSpecs;
            selectedSpecs.push(newSpec);
            this.setState({
                selectedSpecs: selectedSpecs,
                selectedSpecsEmpty: false
            });
        }
    },

    updateInsValue: function (newValue) {
        var tempValue = newValue == "" ? 'all' : newValue;
        if (tempValue === 'all' || this.valueExists(this.state.selectedIns, tempValue)) {

        } else {
            var insName = this.getInsName(tempValue);
            var newIns = {company_id: tempValue, name: insName};
            var selectedIns = this.state.selectedIns;
            selectedIns.push(newIns);
            this.setState({
                selectedIns: selectedIns,
                selectedInsEmpty: false
            });
        }
    },

    loadInsFromServer: function () {
        function option(value, label, color) {
            this.value = value;
            this.label = label;
            this.color = color;
        }

        var newurl = '/api/inscompanies';
        $.ajax({
            url: newurl,
            dataType: 'json',
            cache: false,
            success: (function (data) {
                var optionsSpec = [];
                for (var i = 0; i < data.length; i++) {
                    optionsSpec.push(new option(data[i].company_id, data[i].name, '#6BB476'))
                }
                ;
                this.setState({insCompList: optionsSpec})
            }).bind(this),
            error: (function (xhr, status, err) {

            }).bind(this)
        });
    },


    deleteSelectedSpec: function (id) {
        var selectedSpecs = this.deleteFromSpecsArrayById(this.state.selectedSpecs, id);
        selectedSpecs.length == 0 ? this.setState({selectedSpecsEmpty: true}) : this.setState({selectedSpecsEmpty: false});
        this.setState({
            selectedSpecs: selectedSpecs,
        });
    },

    deleteSelectedIns: function (id) {
        var selectedIns = this.deleteFromInsArrayById(this.state.selectedIns, id);
        selectedIns.length == 0 ? this.setState({selectedInsEmpty: true}) : this.setState({selectedInsEmpty: false});
        this.setState({
            selectedIns: selectedIns,
        });
    },

    deleteFromSpecsArrayById: function (array, id) {
        var i = 0;
        while (i < array.length) {
            if (array[i].speciality_id === id) {
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },

    deleteFromInsArrayById: function (array, id) {
        var i = 0;
        while (i < array.length) {
            if (array[i].company_id === id) {
                array.splice(i, 1);
                break
            }
            i++
        }
        return array;
    },


    valueExists (array, id) {
        for (var i = 0; i < array.length; i++) {
            if (array[i].id === id) return true
        }
        return false
    },

    renderSelectedSpecs: function () {
        var deleteSelectedSpec = this.deleteSelectedSpec;
        var specNodes = this.state.selectedSpecs.map(function (spec) {
            return (<span key={spec.speciality_id}
                          onClick={deleteSelectedSpec.bind(null, spec.speciality_id)}>{spec.specName + ' X '}</span>);
        });
        return <div className="info">{specNodes}</div>;
    },

    renderSelectedIns: function () {
        var deleteSelectedIns = this.deleteSelectedIns;
        var insNodes = this.state.selectedIns.map(function (ins) {
            return (<span key={ins.company_id}
                          onClick={deleteSelectedIns.bind(null, ins.company_id)}>{ins.name + ' X '}</span>);
        });
        return <div className="info">{insNodes}</div>;
    },

    componentDidMount: function () {
        grecaptcha.render(this.refs.recaptchaTarget, {
            sitekey: '6LdonhYTAAAAAFeHRPEcdwLMXrHJFln2mvi1V8cW',
            'callback': this.verifyCallback
        });
        this.loadInsFromServer();
    },


    onChangeName: function (event) {
        var value = event.target.value.trim();
        if (value.length == 0) {
            this.setState({nameWrong: true})
        } else {
            this.setState({nameWrong: false})
        }
        this.setState({name: value})
    },

    onChangePhone: function (event) {
        var value = event.target.value.trim();
        if (!/^[\+]?[(]?[0-9]{3}[)]?[-\s\.]?[0-9]{3}[-\s\.]?[0-9]{4,6}$/.test(value)) {
            this.setState({phoneWrong: true})
        } else {
            this.setState({phoneWrong: false})
        }
        this.setState({phone: value})
    },

    onChangeAddress: function (event) {
        var value = event.target.value.trim();
        if (value.length == 0) {
            this.setState({addressWrong: true})
        } else {
            this.setState({addressWrong: false})
        }
        this.setState({address: value})
    },

    onChangeEmail: function (event) {
        var value = event.target.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            this.setState({emailWrong: true})
        } else {
            this.setState({emailWrong: false})
        }
        this.setState({email: value})
    },

    onChangeNIF: function (event) {
        var value = event.target.value.trim();
        if (value.length == 0) {
            this.setState({nifWrong: true})
        } else {
            this.setState({nifWrong: false})
        }
        this.setState({nif: value})
    },

    onChangeLogin: function (event) {
        var value = event.target.value.trim();
        if (value.length < 5) {
            this.setState({loginShort: true})
        } else {
            this.setState({loginShort: false})
        }
        this.setState({login: value})
    },

    onChangePassword: function (event) {
        var value = event.target.value.trim();
        if (value.length < 8) {
            this.setState({pwdShort: true})
        } else {
            this.setState({pwdShort: false})
        }
        this.setState({pwd: value})
    },

    onChangePasswordRepeat: function (event) {
        var value = event.target.value.trim();
        if (value != this.state.pwd) {
            this.setState({pwdRepeatWrong: true})
        }
        else {
            this.setState({pwdRepeatWrong: false})
        }
        this.setState({pwdRepeat: value})
    },

    onChangeLoginEmail: function (event) {
        var value = event.target.value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            this.setState({loginEmailWrong: true})
        } else {
            this.setState({loginEmailWrong: false})
        }
        this.setState({loginEmail: value})
    },

    onChangeLoginEmailRepeat: function (event) {
        var value = event.target.value.trim();
        if (value != this.state.loginEmail) {
            this.setState({loginEmailRepeatWrong: true})
        } else {
            this.setState({loginEmailRepeatWrong: false})
        }
        this.setState({loginEmailRepeat: value})
    },

    onChangeAgree: function (event) {
        this.setState({agreed: event.target.checked})
    },

    onClickRegister: function () {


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
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.state.loginEmail)) {
            this.setState({loginEmailWrong: true})
        }
        else {
            this.setState({loginEmailWrong: false})
        }
        if (this.state.loginEmail != this.state.loginEmailRepeat) {
            this.setState({loginEmailRepeatWrong: true})
        }
        else {
            this.setState({loginEmailRepeatWrong: false})
        }
        if (this.state.address === undefined || this.state.address === '' || this.state.address === null) {
            this.setState({addressWrong: true})
        }
        else {
            this.setState({addressWrong: false})
        }
        if (this.state.nif === undefined || this.state.nif === '' || this.state.nif === null) {
            this.setState({nifWrong: true})
        }
        else {
            this.setState({nifWrong: false})
        }
        if (this.state.selectedSpecs.length == 0) {
            this.setState({selectedSpecsEmpty: true})
        }
        else {
            this.setState({selectedSpecsEmpty: false})
        }
        if (this.state.selectedIns.length == 0) {
            this.setState({selectedInsEmpty: true})
        }
        else {
            this.setState({selectedInsEmpty: false})
        }
        if (this.state.login === undefined || this.state.login === '' || this.state.login === null || this.state.login.length < 5) {
            this.setState({loginShort: true})
        }
        else {
            this.setState({loginShort: false})
        }
        if (this.state.pwd === undefined || this.state.pwd === '' || this.state.pwd === null || this.state.pwd.length < 8) {
            this.setState({pwdShort: true})
        }
        else {
            this.setState({pwdShort: false})
        }
        if (this.state.pwd != this.state.pwdRepeat) {
            this.setState({pwdRepeatWrong: true})
        }
        else {
            this.setState({pwdRepeatWrong: false})
        }
        if (this.state.loginEmail != this.state.loginEmailRepeat) {
            this.setState({loginEmailRepeatWrong: true})
        }
        else {
            this.setState({loginEmailRepeatWrong: false})
        }


        if (this.state.agreed && !this.state.nameWrong && !this.state.phoneWrong && !this.state.emailWrong && !this.state.addressWrong && !this.state.nifWrong
            && !this.state.selectedSpecsEmpty && !this.state.selectedInsEmpty && !this.state.loginBusy && !this.state.loginShort && !this.state.nifWrong
            && !this.state.pwdShort && !this.state.pwdRepeatWrong && !this.state.loginEmailWrong && !this.state.loginEmailRepeatWrong) {
            console.log("Everything is OK!");
            var registerDTO = {
                "obcervacoes": this.state.obcervacoes,
                "recaptchaResponse": this.state.recaptchaResponse,

                "clinic": {
                    "email": this.state.email,
                    "commercial_name": this.state.name,
                    "phone": this.state.phone,
                    "address": this.state.address,
                    "nif": this.state.nif,
                    "image": this.state.logoFile === undefined || this.state.logoFile === null ? null : this.getBase64Image(this.state.logoFile),
                    "specialities": this.state.selectedSpecs,
                    "insuranceCompanies": this.state.selectedIns
                },
                "user": {
                    "username": this.state.login,
                    "password": this.state.pwd,
                    "email": this.state.email,
                }
            }

            var tokenValue = $("meta[name='_csrf']").attr("content");

            $.ajax({
                url: "/api/register",
                dataType: 'json',
                headers: {
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                    'X-CSRF-TOKEN': tokenValue
                },
                type: 'POST',
                data: JSON.stringify(registerDTO),
                success: function (data) {
                    this.setState({data: data});
                    this.context.history.pushState(null, '/registration_successful')

                }.bind(this),
                error: function (xhr, status, err) {
                    console.error(this.props.url, status, err, xhr);
                }.bind(this)
            });
        }


    },


    verifyCallback: function (response) {
        console.log("Recaptcha response: ", response);
        this.setState({recaptchaResponse: response})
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
            <div id="div_registration_clinica" className="brd">
                <div className="header">
                    <div className="comment"></div>
                    <div className="title">Registrar clinica</div>
                    <div className="logo-container"><a href="/" className="logo"></a></div>
                </div>

                <div className="main">
                    <div>
                        <label style={this.state.nameWrong?redText:{}}>Nome completo *</label>
                        <input type="text" onChange={this.onChangeName} style={this.state.nameWrong?redBorder:{}}/>
                        <label style={this.state.nifWrong?redText:{}}>NIF *</label>
                        <input type="text" style={this.state.nifWrong?redBorder:{}} onChange={this.onChangeNIF}/>
                    </div>

                    <div className="brd-cyan-bottom">
                        <label style={this.state.addressWrong?redText:{}}>Morada</label>
                        <input type="text" onChange={this.onChangeAddress}
                               style={this.state.addressWrong?redBorder:{}}></input>

                        <div className="fill col">
                            <div>
                                <label style={this.state.phoneWrong?redText:{}}>Contacto telefónico *</label>
                                <input type="text" style={this.state.phoneWrong?redBorder:{}}
                                       onChange={this.onChangePhone}/>
                            </div>
                            <div>
                                <label style={this.state.emailWrong?redText:{}}>E-mail *</label>
                                <input type="text" style={this.state.emailWrong?redBorder:{}}
                                       onChange={this.onChangeEmail}/>
                            </div>
                        </div>
                    </div>

                    <div className="brd-cyan-bottom">
                        <label>Logotype</label>


                        <div>
                            <form ref="uploadForm" encType="multipart/form-data" className="upload-file">
                                <label htmlFor="files"><span>Select Image</span></label>
                                <input id="files" type="file" name="files" onChange={this.onFileChange}
                                       accept="image/gif, image/jpeg, image/png"/>
                            </form>
                        </div>
                        <label>{this.state.logoName}</label>
                    </div>

                    <div><h1>Liste das especialidades</h1></div>

                    <div className="brd-cyan-bottom">
                        <label style={this.state.selectedSpecsEmpty?redText:{}}>Especialidade *</label>


                        <Select ref="stateSelect"
                                options={this.props.optionsSpec}
                                optionRenderer={this.renderOption}
                                value={this.state.selectSpecValue}
                                onChange={this.updateSpecValue}
                                valueRenderer={this.renderSpecValue}
                                searchable={this.state.searchable}
                                placeholder="enter speciality"/>


                        {this.state.selectedSpecs.length == 0 ?
                            <div className="info" style={this.state.selectedSpecsEmpty?redText:{}}>No specialities
                                chosen</div> : this.renderSelectedSpecs()}
                    </div>

                    <div><h1>Liste das seguradores</h1></div>
                    <div className="brd-cyan-bottom">
                        <label style={this.state.selectedInsEmpty?redText:{}}>Seguro / Subsistema *</label>

                        <Select ref="stateSelect"
                                options={this.state.insCompList}
                                optionRenderer={this.renderOption}
                                value={this.state.selectSpecValue}
                                onChange={this.updateInsValue}
                                valueRenderer={this.renderSpecValue}
                                searchable={this.state.searchable}
                                placeholder="enter Insurance company"/>

                        {this.state.selectedIns.length == 0 ?
                            <div className="info" style={this.state.selectedInsEmpty?redText:{}}>No insurance companies
                                chosen</div> : this.renderSelectedIns()}
                    </div>

                    <div className="brd-cyan-bottom">
                        <label>Observações</label>
                        <textarea onChange={this.onChangeObcervacoes}></textarea>
                    </div>

                    <div><h1>Confirmação <span>e outros informações</span></h1></div>


                    <div>
                        <div className="col">
                            <div>
                                <label style={this.state.loginBusy||this.state.loginShort?redText:{}}>Login *</label>
                                <input type="text" style={this.state.loginBusy||this.state.loginEmpty?redBorder:{}}
                                       onChange={this.onChangeLogin}/>
                            </div>

                            <div>
                                <label style={this.state.loginEmailWrong?redText:{}}>E-mail *</label>
                                <input type="text" style={this.state.loginEmailWrong?redBorder:{}}
                                       onChange={this.onChangeLoginEmail}/>
                            </div>
                            <div>
                                <label style={this.state.loginEmailRepeatWrong?redText:{}}>Confirme E-mail *</label>
                                <input type="text" style={this.state.loginEmailRepeatWrong?redBorder:{}}
                                       onChange={this.onChangeLoginEmailRepeat}/>
                            </div>


                        </div>
                        <div className="col">
                            <div>
                                <label style={this.state.pwdShort?redText:{}}>Password *</label>
                                <input type="password" style={this.state.pwdShort?redBorder:{}}
                                       onChange={this.onChangePassword}/>
                            </div>
                            <div>
                                <label style={this.state.pwdRepeatWrong?redText:{}}>Confirme password *</label>
                                <input type="password" style={this.state.pwdRepeatWrong?redBorder:{}}
                                       onChange={this.onChangePasswordRepeat}/>
                            </div>

                        </div>
                    </div>
                </div>
                <div className="agree">

                    <div className="captcha" ref="recaptchaTarget"></div>
                    <div><input type="checkbox" id="agr" onChange={this.onChangeAgree}/><label htmlFor="agr">Li e aceito
                        os <a href="#">termos e
                            condições</a> do MedPRO</label></div>
                    {this.state.agreed ? <button onClick={this.onClickRegister}>Confirmar registracação</button> : null}
                </div>
            </div>
        )
    }
});

RegisterContainer.contextTypes = {
    history: React.PropTypes.object.isRequired
};

var Register = connect(mapStateToProps)(RegisterContainer);

module.exports = Register;