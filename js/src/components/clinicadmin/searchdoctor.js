/**
 * Created by fps on 20/04/16.
 */
var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');

var SearchDoctor = React.createClass({


    render: function () {
        return (
            <div id="header">
                <div class="row1">
                    <div></div>
                    <a href="#" class="logo2"></a>
                </div>

                <div class="row2">
                    <div id="search-bar" class="brd">
                        <div class="selectbox specs">
                            <input type="hidden" name="specs-val" id="specs-val" value=""/>
                            <label>Especialidade:&nbsp;</label>

                            <div class="sb">
                                <div class="sb-current"></div>
                                <div class="sb-items sb-close">
                                    <div class="sb-item" data-value="1">Anatomia Patológica</div>
                                    <div class="sb-item" data-value="2">Angiografia</div>
                                    <div class="sb-item" data-value="3">Biópsias</div>
                                    <div class="sb-item" data-value="4">Cardiologia</div>
                                    <div class="sb-item" data-value="5">Cardiologia Pediátrica</div>
                                </div>
                            </div>
                        </div>

                        <div class="selectbox location">
                            <input type="hidden" name="location-val" id="location-val" value=""/>
                            <label>Localização:&nbsp;</label>

                            <div class="sb">
                                <div class="sb-current"></div>
                                <div class="sb-items sb-close">
                                    <div class="sb-submenu sb-close" data-value="Braga">Braga
                                        <div class="sb-submenu-items">
                                            <div class="sb-submenu-item" data-value="6">Amares</div>
                                            <div class="sb-submenu-item" data-value="7">Barcelos</div>
                                            <div class="sb-submenu-item" data-value="8">Braga</div>
                                            <div class="sb-submenu-item" data-value="9">Cabeceiras de Basto
                                            </div>
                                            <div class="sb-submenu-item" data-value="10">Celorico de Basto</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button class="pesquisar">Pesquisar</button>
                    </div>
                </div>
            </div>
        );
    }
});

module.exports = SearchDoctor;
