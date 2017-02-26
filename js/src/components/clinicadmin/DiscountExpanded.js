var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');

var DiscountExpanded = React.createClass({
  getInitialState: function() {
    return ({
      searchable: true,
      specialities: []
    });
  },

  componentDidMount: function () {
    this.prepareSelects();
  },

  renderSelectedOptions: function (mode, options) {
    if (options === undefined || options === null) {
        return;
    }
    var deleteSelectedSpec = this.deleteSelectedOption;
    var nodes = options.map(function (option) {
      var id = mode === "specialities" ? option.speciality_id : option.id;
      var name = mode === "specialities" ? option.specName : option.name;
      return (
        <div className="chosen-specs__item" key={id}>
          <span>{name}</span>
          <span className="Select-clear-zone"
                onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
        </div>
      );
    });
    return <div className="chosen-specs">{nodes.length === 0 ? 'No options chosen' : nodes}</div>;
  },

  prepareSelects: function() {
    var tempSpecialities = JSON.parse(JSON.stringify(this.props.specialitiesOptions));

  },

  render: function() {
    var formattedData = moment(this.props.data.validTo, "DD/MM/YYYY").format("DD/MM/YYYY");
    console.log('tempSpecialities',  JSON.parse(JSON.stringify(this.props.specialitiesOptions)));
    console.log('this props data', this.props.data);
    return (
      <form className="form form--promo-page">
        <a className="cancel" onClick={this.props.handleEditDiscount}>
          <i className="fa fa-close" aria-hidden="true"></i>
          <span>Fechar forma e acabar mudanças</span>
        </a>
        <fieldset>
          <legend className="form__header">New promo</legend>

          <div className="form__item">
            <label htmlFor="1">Nome do promoção<sup>*</sup></label>
            <input type="text" id="1" placeholder="Do something" defaultValue={this.props.data.title} style={{ width: '100%' }}/>
          </div>

          <div className="form__item">
            <label>Validade da promoção<sup>*</sup></label>
            <Datetime value={formattedData}/>
          </div>

          <div className="form__item">
            <label>Especialidades</label>
            <Select ref="stateSelect"
                    options={this.state.specialities}/>

            <div className="chosen-specs">
              <div className="chosen-specs__item">
                <span>Especialidade</span><span className="Select-clear-zone"></span>
              </div>
            </div>
          </div>

          <div className="form__item">
            <label htmlFor="4">Informação</label>
            <textarea id="4" placeholder="Do something" defaultValue={this.props.data.text}></textarea>
          </div>

          <div className="form__upload-promo-image">
            <div className="form__item form__item--image">
              <label>Imagem</label>
              <img src={this.props.data.image} alt="Imagem" width="520" height="150"/>
            </div>
            <div className="upload-image">
              <input type="file" id="211"/>
              <label htmlFor="211">
                <i className="fa fa-pencil" aria-hidden="true"></i>Escolher imagem</label>
              <span className="upload-image__file-name invisible"><i className="fa fa-picture-o" aria-hidden="true"></i>IMG_Tiago_Pereira_photo.jpeg</span>
            </div>
          </div>

          <button className="btn form__btn">
            <span>Adicionar</span>
          </button>

        </fieldset>
      </form>
    )
  }
});

module.exports = DiscountExpanded;
