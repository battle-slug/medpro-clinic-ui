/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');


var MyDoctorEditExisting = React.createClass({

    render: function () {
        return (
            <form className="add">
                <div>
                    <a href="#" className="add">Adicionar novo promoção</a>
                </div>

                <div>
                    <label>Nome do médico</label>
                    <input type="text"/>
                </div>

                <div>
                    <label>Especialidade</label>

                    <div className="selectbox specs">
                        <input type="hidden" name="specs-val" value=""/>

                        <div className="sb">
                            <div className="sb-current"></div>
                            <div className="sb-items sb-close">
                                <div className="sb-item" data-value="1">Anatomia Patológica</div>
                                <div className="sb-item" data-value="2">Angiografia</div>
                                <div className="sb-item" data-value="3">Biópsias</div>
                                <div className="sb-item" data-value="4">Cardiologia</div>
                                <div className="sb-item" data-value="5">Cardiologia Pediátrica</div>
                            </div>
                        </div>
                    </div>
                    <div className="comment">Especialidade X, Especialidade X, Especialidade X</div>
                </div>

                <div>
                    <label>Informação</label>
                    <textarea>Ele é especialista no tratamento, diagnóstico de doenças do aparelho geniturinário no homem, do trato urinário em mulheres. Profissionalmente tratar a infertilidade masculina, adenoma de próstata, impotência, disfunção erétil, litíase urinária, e outros. Dr. Pereira cirurgia urológica carrega diferentes graus de complexidade.</textarea>
                </div>

                <div>
                    <label>Esperiência</label>
                    <input type="text"/>
                </div>

                <div>
                    <label>Servicos</label>
                    <input type="text"/>
                </div>

                <div>
                    <label>Formação</label>

                    <div className="selectbox formacao">
                        <input type="hidden" name="formacao-val" value=""/>

                        <div className="sb">
                            <div className="sb-current"></div>
                            <div className="sb-items sb-close">
                                <div className="sb-item" data-value="1"></div>
                                <div className="sb-item" data-value="2"></div>
                                <div className="sb-item" data-value="3"></div>
                                <div className="sb-item" data-value="4"></div>
                                <div className="sb-item" data-value="5"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div>
                    <label>Cursos</label>
                    <input type="text"/>
                </div>

                <div>
                    <label>Preço</label>
                    <input type="text"/>
                </div>

                <div>
                    <label>Hórario</label>

                    <div className="selectbox horario">
                        <input type="hidden" name="horario-val" value=""/>

                        <div className="sb">
                            <div className="sb-current"></div>
                            <div className="sb-items sb-close">
                                <div className="sb-item" data-value="1"></div>
                                <div className="sb-item" data-value="2"></div>
                                <div className="sb-item" data-value="3"></div>
                                <div className="sb-item" data-value="4"></div>
                                <div className="sb-item" data-value="5"></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="center">
                    <button>Adicionar</button>
                </div>
            </form>
        );
    }
});

module.exports = MyDoctorEditExisting;