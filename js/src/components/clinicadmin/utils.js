var React = require('react');
var moment = require('moment');

export function formUrl(pathname, parameters) {
    console.log('FormUrl parameters are ', parameters)
    var url = pathname
    for (var i = 0; i < parameters.length; i++) {
        if (parameters[i].value == null || parameters[i].value == undefined || parameters[i].value == '' || parameters[i].value == 'all') {
            continue
        }
        else {
            url = url.indexOf('?') > 0 ? url.concat('&', parameters[i].name, '=', parameters[i].value) : url.concat('?', parameters[i].name, '=', parameters[i].value)
        }
    }
    console.log('FormUrl final url is ', url)
    return url
}


export function setValueToState(name, value) {
    this.setState({
        [name]: value
    })
}

export function renderOption(option) {
    return <span>{option.label} </span>;
}

export function renderValue(option) {
    return <span>{option.label}</span>;
}

export function loadDataFromServer(url, callback1, callback2) {
    $.ajax({
        url: url,
        dataType: 'json',
        cache: false,
        success: function (data) {
            callback1(callback2(data));
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

export function removeBusyFromChosenDate(data, appDate) {
    //var hours = data[appDate.format('DD') - 1].spans;
    //for (var i = 0; i < hours.length; i++) {
    //    if (hours[i].start === appDate.utc().format('HH:mm')) {
    //        console.log('removeBusyFromChosenDate', appDate.utc().format('HH:mm'));
    //        hours[i].busy = false;
    //        break;
    //    }
    //}
    //data[appDate.format('DD') - 1].spans = hours;
    return data;
}

export function showError(text) {
    var node = document.createElement("LI");
    var textNode = document.createTextNode(text);
    node.appendChild(textNode);
    document.getElementById("alert-fail-messages").appendChild(node);
    var alertElement = document.getElementById("alert-fail");
    alertElement.classList.remove("invisible");
}

export function showSuccess(text) {
    var node = document.createElement("LI");
    var textNode = document.createTextNode(text);
    node.appendChild(textNode);
    document.getElementById("alert-success-messages").appendChild(node);
    var alertElement = document.getElementById("alert-success");
    alertElement.classList.remove("invisible");
}