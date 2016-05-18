import {regDispatcher, docDispatcher, specDispatcher, clinDispatcher, docIndDispatcher, clinIndDispatcher, locationDispatcher, promosDispatcher, searchTypeDispatcher} from './dispatchers.js'
import {currentRegIdCreator, setRegCreator, setSpecCreator, doctorsCreator, clinicsCreator, setDocCreator, setClinCreator, locationCreator, orderByCreator, setClinDocsCreator, searchTypeCreator, setPromosCreator} from './actions.js'
export function formQuery(parameters) {
    var query = {};
    for (var i = 0; i < parameters.length; i++) {
        if (parameters[i].value == null || parameters[i].value == undefined || parameters[i].value == '' || parameters[i].value == 'all') {
            continue
        } else {
            query[parameters[i].name] = parameters[i].value
        }
    }
    return query
}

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

export function loadRegionsFromServer(callback) {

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
                var opt = new option(data[i].district_id + data[i].distName, data[i].distName + ":",'#666666');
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
            callback(optionsReg);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

export function loadSpecialitiesFromServer(callback) {

    function option(value, label, color) {
        this.value = value;
        this.label = label;
        this.color = color;
    }

    $.ajax({
        url: "/api/specialities/",
        dataType: 'json',
        cache: false,
        success: function (data) {
            var optionsSpec = [];
            for (var i = 0; i < data.length; i++) {
                optionsSpec.push(new option(data[i].speciality_id, data[i].specName, '#6BB476'))
            }
            ;
            callback(optionsSpec);
        }.bind(this),
        error: function (xhr, status, err) {
            console.error(this.props.url, status, err.toString());
        }.bind(this)
    });
}

export function intersperse(arr, sep) {
    if (arr.length === 0) {
        return [];
    }
    return arr.slice(1).reduce(function (xs, x, i) {
        return xs.concat([sep, x]);
    }, [arr[0]]);
}

export function fetch(location) {

    console.log("Location in fetch is ", location);
    locationDispatcher(locationCreator(location));
    var url = "/api" + location.pathname + location.search;
    if (location.pathname.indexOf("search/doctors") > -1) {
        loadResultsFromServer(url, docDispatcher);
        searchTypeDispatcher('doctors')
    }
    else if (location.pathname.indexOf("search/clinics") > -1) {
        loadResultsFromServer(url, clinDispatcher);
        searchTypeDispatcher('clinics')
    }
    else if (location.pathname.indexOf("/doctors/") == 0) {
        loadResultsFromServer(url, docIndDispatcher);
        searchTypeDispatcher('doctors')
    }
    else if (location.pathname.indexOf("/clinics/") == 0) {
        loadResultsFromServer(url, clinIndDispatcher);
        searchTypeDispatcher('clinics')
    }
    else if (location.pathname.indexOf("/schedule/") == 0) {
        loadResultsFromServer("/api/doctors/" + location.pathname.substring(10, location.pathname.length), docIndDispatcher)
    }
    else if (location.pathname.indexOf("/promos") == 0) {
        loadResultsFromServer(url, promosDispatcher);
        searchTypeDispatcher('promos')
    }

}

export function loadResultsFromServer(url, callback) {
    var newurl = url;
    $.ajax({
        url: newurl,
        dataType: 'json',
        cache: false,
        success: (function (data) {
            console.log("data in loadResultsFromServer is ", data, "url is ", newurl);
            callback(data);
        }).bind(this),
        error: (function (xhr, status, err) {
            console.error("Error in loadResultsFromServer, url is ", newurl, status, err.toString());
        }).bind(this)
    });
}