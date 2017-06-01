var React = require('react');
var Select = require('react-select');
var Datetime = require('react-datetime');
var moment = require('moment');
var DOMPurify = require('dompurify');

import {Validator} from './Validator.js';
import {SANITIZING_ERROR, ARRAY_NOT_EMPTY_TEMPLATE} from './ValidationErrors.js';
import {setWrongFieldsInNewDiscount, setWrongFieldsInEditDiscount, setDiscounts, setNewDiscount, setEditDiscount} from './Actions.js';
import {USER_PIC_PATH} from './EnvVariables.js';
import {showMessage, hideMessage, showSpinner, hideSpinner, charactersLeft} from './utils.js';
import {TEXTAREA_MAX_VALUE} from './constants.js';

var ImageName = React.createClass({
  render: function () {
    return (
      <span className='upload-image__file-name'>
          <i className='fa fa-picture-o' aria-hidden='true'></i>{this.props.logoName}
      </span>
    )
  }
});

var DiscountExpanded = React.createClass({
  getInitialState: function() {
    return ({
      searchable: true,
      specialities: []
    });
  },

   componentDidUpdate(prevProps, prevState) {
      if (this.props.data != prevProps.data) {
        this.prepareSelects();
      }
   },

  prepareSelects: function() {
    var tempSpecialities = JSON.parse(JSON.stringify(this.props.specialitiesOptions));
    for (var i = tempSpecialities.length - 1; i > -1; i--) {
      for (var j = 0; j < this.props.data.specialities.length; j++) {
        if (tempSpecialities[i].value == this.props.data.specialities[j].speciality_id) {
          tempSpecialities.splice(i, 1);
          break;
        }
      }
    }
    this.setState({
        specialities: tempSpecialities
    });
  },

  deleteSelectedOption: function(id, mode) {
    // console.log('deleteSelectedOption', 'id', id, 'mode', mode);
    var tempFields = (JSON.parse(JSON.stringify(this.props.data)));
    var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
    var toDelete = JSON.parse(JSON.stringify(this.props.data[mode]));

    var selectedOptions = this.deleteFromArrayById(toDelete, id, mode);

    tempFields[mode] = selectedOptions;

    // All the selects we have here are obligatory. That means that if any of them
    // contains no elements, the field should be marked as wrong.
    if (selectedOptions.length === 0) {
        tempWrongFields[mode] = 'Specialities: ' + ARRAY_NOT_EMPTY_TEMPLATE;
    }
    else {
        tempWrongFields[mode] = false;
    }

    if (this.props.isEditModule) {
      this.props.dispatch(setEditDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInEditDiscount(tempWrongFields));
    }
    else {
      this.props.dispatch(setNewDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInNewDiscount(tempWrongFields));
    }

    this.addDeletedOptionToSelect(id, mode);
  },

  addDeletedOptionToSelect: function (id, mode) {
    // console.log('addDeletedOptionToSelect', 'id', id, 'mode', mode);
      var tempOptions = JSON.parse(JSON.stringify(this.state[mode]));
      var allOptions = this.props[mode + 'Options'];
      // console.log('allOptions', allOptions);
      for (var i = 0; i < allOptions.length; i++) {
          if (id == allOptions[i].value) {
              tempOptions.push({value: allOptions[i].value, label: allOptions[i].label});
              break;
          }
      }
      tempOptions = tempOptions.sort(function (a, b) {
          var keyA = a.label, keyB = b.label;
          return keyA.localeCompare(keyB);
      });
      this.setState({
        [mode]: tempOptions
      });
  },

  renderSelectedOptions: function (mode, options) {
    // console.log('renderSelectedOptions', 'mode', mode, 'options', options);
    if (options === undefined || options === null) {
        return;
    }
    var deleteSelectedSpec = this.deleteSelectedOption;
    var nodes = options.map(function (option) {
      var id = mode === 'specialities' ? option.speciality_id : option.id;
      // console.log('option.speciality_id', option.speciality_id);
      var name = mode === 'specialities' ? option.specName : option.name;
      // console.log('option.specName', option.specName);
      return (
        <div className='chosen-specs__item' key={id}>
          <span>{name}</span>
          <span className='Select-clear-zone'
                onClick={deleteSelectedSpec.bind(null, id, mode)}></span>
        </div>
      );
    });
    return <div className='chosen-specs'>{nodes.length === 0 ? 'No options chosen' : nodes}</div>;
  },

  setField: function (fieldName, wrong, value) {
    // console.log('setField ', fieldName, wrong, value);
    var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
    var tempFields = JSON.parse(JSON.stringify(this.props.data));

    if (fieldName === 'state') {
        tempFields.state.type = value;
    }
    else {
        tempWrongFields[fieldName] = wrong;
        tempFields[fieldName] = value;
    }
    // console.log('setField tempWrongFields', tempWrongFields, 'setField tempFields', tempFields);

    if (this.props.isEditModule) {
      this.props.dispatch(setEditDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInEditDiscount(tempWrongFields));
    }
    else {
      this.props.dispatch(setNewDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInNewDiscount(tempWrongFields));
    }
  },

  getOptionName: function (id, mode) {
    // console.log('getOptionName', 'id', id, 'mode', mode);
    for (var i = 0; i < this.state[mode].length; i++) {
      if (this.state[mode][i].value === id) {
        return this.state[mode][i].label;
      }
    }
  },

  valueExists (array, id, mode) {
    // console.log('valueExists', 'ARRAY', array, 'ID', id, 'MODE', mode);
    var fieldName = mode === 'specialities' ? 'speciality_id' : 'id';
    for (var i = 0; i < array.length; i++) {
      if (array[i][fieldName] == id) {
        return true
      }
    }
    return false
  },

  deleteFromArrayById: function (array, id, mode) {
    // console.log('deleteFromArrayById array', array, 'id', id, 'mode', mode);
    var fieldName = mode === 'specialities' ? 'speciality_id' :
        mode === 'options' ? 'value' : 'id';
    for(var i = 0; i < array.length; i++) {
      if (array[i][fieldName] == id) {
          array.splice(i, 1);
          break
      }
    }

    // var i = 0;
    // while (i < array.length) {
    //     if (array[i][fieldName] == id) {
    //         array.splice(i, 1);
    //         break
    //     }
    //     i++
    // }
    return array;
  },

  updateSelectedValues: function (fieldName, newValue) {
    // console.log('updateSelectedValues value', newValue, 'fieldName', fieldName);
    var tempValue = newValue == '' ? 'all' : newValue;
    if (tempValue !== 'all' && !this.valueExists(this.props.data[fieldName], tempValue, fieldName)) {
      var optionName = this.getOptionName(tempValue, fieldName);

      var newOption = fieldName === 'specialities' ? {
          speciality_id: tempValue, specName: optionName
      } : {id: tempValue, name: optionName};

      var tempFields = JSON.parse(JSON.stringify(this.props.data));
      var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));

      // if a value selected then at least one item is selected and field should
      // not longer be marked as wrong.
      tempWrongFields[fieldName] = false;
      tempFields[fieldName].push(newOption);

      // Remove from the corresponding list of items accessible for selecting.
      var tempOptions = this.deleteFromArrayById((JSON.parse(JSON.stringify(this.state[fieldName]))),
          newValue, 'options');

      this.setState({
          [fieldName]: tempOptions
      });

      if (this.props.isEditModule) {
        this.props.dispatch(setEditDiscount(tempFields));
        this.props.dispatch(setWrongFieldsInEditDiscount(tempWrongFields));
      }
      else {
        this.props.dispatch(setNewDiscount(tempFields));
        this.props.dispatch(setWrongFieldsInNewDiscount(tempWrongFields));
      }
    }
  },

  updateDate: function(fieldName, value) {
    var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
    var tempFields = JSON.parse(JSON.stringify(this.props.data));

    tempFields[fieldName] = moment(value).format('YYYY-MM-DD');
    // console.log('date value in updateDate', fieldName, moment(value).format('DD/MM/YYYY'));

    var error = Validator[fieldName](value);
    // console.log('error date', error);

    if(error) {
      tempWrongFields[fieldName] = error;
    } else {
      tempWrongFields[fieldName] = false;
    }

    if (this.props.isEditModule) {
      this.props.dispatch(setEditDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInEditDiscount(tempWrongFields));
    }

    else {
      this.props.dispatch(setNewDiscount(tempFields));
      this.props.dispatch(setWrongFieldsInNewDiscount(tempWrongFields));
    }
  },

  // For valid intervals in the calendar
  validDatesFrom: function(current) {
    var validTo = moment.utc(this.props.data.validTo, 'YYYY-MM-DD', true);
    if(this.props.data.validTo === undefined) {
      return current;
    }
    return current.isBefore(validTo);
  },

  validDatesTo: function(current) {
    var validFrom = moment.utc(this.props.data.validFrom, 'YYYY-MM-DD', true);
    if(this.props.data.validFrom === undefined) {
      return current;
    }
    return current.isAfter(validFrom);
  },

  getBase64Image: function (imgElem, callback) {
      var reader = new FileReader();
      reader.addEventListener('load', function () {
          callback(reader.result);
      }, false);
      reader.readAsDataURL(imgElem);
  },

  onFileChange: function (e) {
    if (e.target.files[0].size > 200000) {
      this.setState({
          logoName: 'Sorry, file size should not exceed 200 kb'
      })
    }
    else {
      this.setState({
          logoName: e.target.files[0].name
      });
      this.getBase64Image(e.target.files[0], this.setStateCallback);
    }
  },

  setStateCallback: function (object) {
    this.setField('imageBase64', false, object);
  },


  checkAndAddFieldToDiscount(fieldName, event) {
    // console.log('checkAndAddFieldToDiscount', fieldName);
      var value = event.target.value;
      // Validate value with a function of which name coincides with the field name.
      // Returns error message or undefined.
      var validationResult = Validator[fieldName](value);
      // Sanitize value. No html tags allowed. If the value contains html tags,
      // the result will differ. If the value is safe, the same value will be returned.
      var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
      var prohibitedTagsError = sanitizedValue !== value ? SANITIZING_ERROR : false;
      this.setField(fieldName, prohibitedTagsError ? prohibitedTagsError : validationResult,
          value);
  },

  validateAllFieldsBeforeSaving: function (errors, tempWrongFields) {
    // console.log('validateAllFieldsBeforeSaving');
    var requiredFields = ['title', 'validFrom', 'validTo', 'specialities'];
    for (var i = 0; i < requiredFields.length; i++) {
      var error = Validator[requiredFields[i]](this.props.data[requiredFields[i]]);
      if (error) {
          tempWrongFields[requiredFields[i]] = error;
          errors.push(error);
      }
      else {
          tempWrongFields[requiredFields[i]] = false;
      }
    }
  },

  sanitizeAllFieldsBeforeSaving: function (errors, tempWrongFields) {
    //  console.log('this.props.data', this.props.data);
    var fieldsToSanitize = ['title', 'text'];
    var sanitizingErrors = [];
    for (var i = 0; i < fieldsToSanitize.length; i++) {
      var fieldName = fieldsToSanitize[i];
      var value = this.props.data[fieldName];
      if (value) {
        var sanitizedValue = DOMPurify.sanitize(value, {ALLOWED_TAGS: []});
        var sanitizingError = sanitizedValue !== value ? SANITIZING_ERROR : false;
        if (sanitizingError) {
            // console.log('sanitizing error for field ', fieldName, this.props.data[fieldName]);
            tempWrongFields[fieldName] = sanitizingError;
            sanitizingErrors.push(sanitizingError);
        }
        else {
          tempWrongFields[fieldName] = tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
        }
      }
      else {
        tempWrongFields[fieldName] = tempWrongFields[fieldName] ? tempWrongFields[fieldName] : false;
      }
    }
    if (sanitizingErrors.length > 0) {
        errors.push(SANITIZING_ERROR);
    }
  },

  updateDiscountsAfterSavingNew(data) {
    var tempDiscounts = JSON.parse(JSON.stringify(this.props.discounts));
    tempDiscounts.resultSet.unshift(data);
    this.props.dispatch(setDiscounts(tempDiscounts));
    this.props.dispatch(setNewDiscount(this.props.cleanedObject(this.props.data)));
  },

  updateExistingDiscountAfterSaving: function (data) {
    var tempDiscounts = JSON.parse(JSON.stringify(this.props.discounts));
    for (var i = 0; i < tempDiscounts.resultSet.length; i++) {
      if (tempDiscounts.resultSet[i].id == data.id) {
          tempDiscounts.resultSet[i] = data;
          break;
      }
    }
    this.props.dispatch(setDiscounts(tempDiscounts));
  },

  handleSaveButtonClick: function(event) {
    event.preventDefault();

    var tempWrongFields = JSON.parse(JSON.stringify(this.props.wrongFields));
    var errors = [];

    this.validateAllFieldsBeforeSaving(errors, tempWrongFields);
    this.sanitizeAllFieldsBeforeSaving(errors, tempWrongFields);

    if (this.props.isEditModule) {
      this.props.dispatch(setWrongFieldsInEditDiscount(tempWrongFields));
    }
    else {
      this.props.dispatch(setWrongFieldsInNewDiscount(tempWrongFields));
    }

    if (errors.length > 0) {
      showMessage('fail', 'Error', errors);
      this.setState({
          saveError: true,
          justSaved: true,
          saveMessages: ['Error, please check entered data']
      });
      return;
    }

    // this.updateDiscountsAfterSavingNew(JSON.parse(JSON.stringify(this.props.data)));

    showSpinner();

      var tokenValue = $("meta[name='_csrf']").attr('content');

    $.ajax({
      url: this.props.data.id == undefined ? '/api/clinic_administration/createDiscount' :
          '/api/clinic_administration/saveDiscount',
      dataType: 'json',
      headers: {
          'Accept': 'application/json', 'Content-Type': 'application/json',
          'X-CSRF-TOKEN': tokenValue
      },
      type: 'POST',
      data: JSON.stringify(this.props.data),
      cache: false,
      success: function (data) {
          hideSpinner();
          showMessage('success', 'Success', ['Discount was saved successfully']);
          this.props.data.id == undefined ?
          this.updateDiscountsAfterSavingNew(data) : this.updateExistingDiscountAfterSaving(data);
          this.props.handleEditDiscount();
      }.bind(this), error: function (xhr, status, err) {
          hideSpinner();
          switch (err.toString) {
            case 'Forbidden':
              showMessage('fail', 'Error', ['Please login first']);
              break;
            default:
              showMessage('fail', 'Error', ['Error saving discount details', 'Please try' + ' again later']);
          }
      }.bind(this)
    });
  },

  render: function() {
    return (
      <form className='form form--promo-page'>
        <a className='cancel' onClick={this.props.handleEditDiscount}>
          <i className='fa fa-close' aria-hidden='true'></i>
          <span>Fechar forma e acabar mudanças</span>
        </a>
        <fieldset>
          <legend className='form__header'>
            <span>Promoção</span>
            {this.props.isEditModule ? <button type='button' className='edit edit--cancel'
             onClick={showMessage.bind(null, 'confirm', 'Cancelar promoção?', 'Are you sure?')}>
             <i className='fa fa-trash' aria-hidden='true'></i>De-marcar promoção</button> : null}
          </legend>

          <div className={this.props.wrongFields.title ? 'form__item form__item--full-width invalid-input' : 'form__item form__item--full-width'}>
            <label htmlFor='name'>Nome do promoção<sup>*</sup></label>
            <input type='text'
                  id='name'
                  onChange={this.checkAndAddFieldToDiscount.bind(this, 'title')}
                  placeholder='Write discount`s title'
                  value={this.props.data.title}/>
          </div>

          <div className={this.props.wrongFields.validFrom || this.props.wrongFields.validTo ? 'form__item invalid-input' : 'form__item'}>
            <label>Validade da promoção<sup>*</sup></label>
            <Datetime onChange={this.updateDate.bind(this, 'validFrom')}
                      value={this.props.data.validFrom == undefined ? '' : moment(this.props.data.validFrom).format('DD/MM/YYYY')}
                      isValidDate={this.validDatesFrom}
                      timeFormat={false}
                      input={true}
                      closeOnSelect={true}
                      locale='pt-pt'/>
            <Datetime onChange={this.updateDate.bind(this, 'validTo')}
                      value={this.props.data.validTo == undefined ? '' : moment(this.props.data.validTo).format('DD/MM/YYYY')}
                      isValidDate={this.validDatesTo}
                      timeFormat={false}
                      input={true}
                      closeOnSelect={true}
                      locale='pt-pt'/>
          </div>

          <div className={this.props.wrongFields.specialities ? 'form__item invalid-input' : 'form__item'}>
            <label>Especialidades</label>
            <Select ref='stateSelect'
                    value={undefined}
                    onChange={this.updateSelectedValues.bind(this, 'specialities')}
                    options={this.state.specialities}
                    searchable={this.state.searchable}/>

            {this.renderSelectedOptions('specialities', this.props.data.specialities)}

          </div>

          <div className={this.props.wrongFields.description ? 'form__item form__item--textarea invalid-input' : 'form__item form__item--textarea'}>
            <div className="form__counter">
              <span className="form__characters">{charactersLeft(this.props.data.text)}</span>
              <span>characters left</span>
            </div>
            <label htmlFor='info'>Informação</label>
            <textarea id='info'
                      placeholder='Describe the discount'
                      value={this.props.data.text}
                      onChange={this.checkAndAddFieldToDiscount.bind(this, 'text')}>
            </textarea>
          </div>

          <div className='form__upload-promo-image'>
            <div className='form__item form__item--image'>
              <label>Imagem</label>
              {this.props.data.image === undefined ? <span className='no-image'><i className='fa fa-camera' aria-hidden='true'></i></span> :
              <img src={USER_PIC_PATH + this.props.data.image} alt={this.props.title} width='520' height='150'/>}
            </div>
            <div className='upload-image'>
              <input type='file'
                     id='image'
                     accept='image/gif, image/jpeg, image/png'
                     onChange={this.onFileChange}/>
              <label htmlFor='image'>
                <i className='fa fa-pencil' aria-hidden='true'></i>Escolher imagem</label>
                {this.state.logoName === undefined ? '' :
                    <ImageName logoName={this.state.logoName}/>}
            </div>
          </div>

          <button className='btn form__btn' onClick={this.handleSaveButtonClick}>
            <span>Adicionar</span>
          </button>

        </fieldset>
      </form>
    )
  }
});

module.exports = DiscountExpanded;
