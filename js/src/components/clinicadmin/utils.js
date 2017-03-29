var React = require('react');
var moment = require('moment');
import {tabCreator, setSpecCreator, setDocOptionsCreator, setMyDocsCreator, setOptionsIns, setAppointments, setDiscounts} from './Actions.js'



export function formUrl(pathname, parameters) {
    console.log('FormUrl parameters are ', parameters);
    var url = pathname
    for (var i = 0; i < parameters.length; i++) {
        if (parameters[i].value == null || parameters[i].value == undefined || parameters[i].value == '' || parameters[i].value == 'all') {
            continue
        }
        else {
            url = url.indexOf('?') > 0 ? url.concat('&', parameters[i].name, '=', parameters[i].value) : url.concat('?', parameters[i].name, '=', parameters[i].value)
        }
    }
    console.log('FormUrl final url is ', url);
    return url
}

export var filterValue = 0;

export function setValueToState(name, value) {
  this.setState({
      [name]: value
  });
}

export function renderOption(option) {
    return <span>{option.label} </span>;
}

export function renderValue(option) {
    return <span>{option.label}</span>;
}

export function loadDataFromServer(url, callback1, callback2) {
  // console.log("Loading from server", url);
  $.ajax({
    url: url,
    dataType: 'json',
    cache: false,
    success: function (data) {
        callback1(callback2(data));
    }.bind(this),
    error: function (xhr, status, err) {
        console.error(url, status, err.toString());
    }.bind(this)
  });
}


export function showMessage(name, header, text) {
    var headerNode = document.getElementById(name + "-header");
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    headerNode.appendChild(document.createTextNode(header));
    var textNode = document.getElementById(name + "-text");
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    if (typeof text !== 'string') {
        for (var i = 0; i < text.length; i++) {
            textNode.appendChild(document.createTextNode(text[i]));
            textNode.appendChild(document.createElement('BR'));
        }
    }
    else {
        textNode.appendChild(document.createTextNode(text));
    }


    var alertElement = document.getElementById(name+"-alert");
    alertElement.classList.remove("invisible");
}

export function hideMessage(name) {
    var headerNode = document.getElementById(name+"-header");
    while (headerNode.firstChild) {
        headerNode.removeChild(headerNode.firstChild);
    }
    var textNode = document.getElementById(name+"-text");
    while (textNode.firstChild) {
        textNode.removeChild(textNode.firstChild);
    }
    var el = document.getElementById(name+"-alert");
    el.classList.add("invisible");
}

export function getAsyncSearchResults (url, fieldName, input, callback) {
    // console.log("getSearchResults", fieldName, url, input);
    var result = {
        complete: false
    };
    if (typeof(input) === 'string' && input.replace(/^\s+|\s+$/g, '').length != 0) {
        input = input.toLowerCase();
        $.ajax({
            url: url + input,
            dataType: 'json',
            cache: false,
            success: function (data) {
                result.options = data;
                //this.setState({[fieldName]: result});
                callback(null, result);
            }.bind(this),
            error: function (xhr, status, err) {
                callback(err);
            }.bind(this)
        });
    }
    result.options = [];
    callback(null, result);
}

export function findNameById(fielName, id) {
    var options = this.state[fielName].options;
    for (var i = 0; i < options.length; i++) {
        if (options[i].value == id) {
            return options[i].label;
            break;
        }
    }
}

export function fetch(store, location) {
    // console.log("Location in fetch is ", location);
    var url = "/api" + location.pathname + location.search;
    if (location.pathname.indexOf("appointments") > -1) {
        loadDataFromServer(url, store.dispatch, setAppointments);
    }
    else if (location.pathname.indexOf("doctors") > -1) {
        loadDataFromServer(url,  store.dispatch, setMyDocsCreator);
    }
    else if (location.pathname.indexOf("discounts") > -1) {
        loadDataFromServer(url,  store.dispatch, setDiscounts);
    }
}

export function getBase64Image(imgElem, callback) {
    var reader = new FileReader();
    reader.addEventListener("load", function () {
        callback(reader.result);
    }, false);
    reader.readAsDataURL(imgElem);
}

export function showSpinner() {
    var el = document.getElementById("spinner");
    el.classList.remove("invisible");
}

export function hideSpinner() {
    var el = document.getElementById("spinner");
    el.classList.add("invisible");
}

export function intersperse(arr, sep) {
    if (arr.length === 0) {
        return [];
    }
    return arr.slice(1).reduce(function (xs, x, i) {
        return xs.concat([sep, x]);
    }, [arr[0]]);
}

export function cleanedFiltersObject(object) {
  var objectToClean = JSON.parse(JSON.stringify(object));
  for (var key in objectToClean) {
    objectToClean[key] = undefined;
  };
  // filterValue = 0;
  return objectToClean;
}

export function isFilterEmpty(object) {
  var keysInObject = function(object) {
    var checkedObject = JSON.parse(JSON.stringify(object));
    var array = [];
    for (var key in checkedObject) {
      array.push(checkedObject[key]);
    };
    // console.log('array', array);
    return array;
  };

  if(keysInObject(object).length === 0) {
    // console.log('true')
    return true;
  } else {
    // console.log('false');
    return false;
  }
}

// export function isFilterEmpty(object) {
//   var checkedObject = JSON.parse(JSON.stringify(object));
//   for (var key in checkedObject) {
//     if(checkedObject[key] == '') {
//       console.log('filterValue before deleting', filterValue);
//       filterValue--;
//       console.log('filterValue after deleting', filterValue);
//     }
//   };
//   return filterValue;
// }
