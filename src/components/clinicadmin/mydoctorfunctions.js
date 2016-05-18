export function getInitialState() {
    return ({
        searchable: true,
        selectSpecValue: undefined,
        multi: true,
        selectedSpecs: [],
        insCompList: [],
        selectedIns: []
    })
}

export function updateSpecValue(newValue) {
    var tempValue = newValue == "" ? 'all' : newValue;
    if (tempValue === 'all' || this.valueExists(this.state.selectedSpecs, tempValue)) {

    } else {
        console.log("updateSpecValue");
        var specName = this.getSpecName(tempValue);
        var newSpec = {speciality_id: tempValue, specName: specName};
        var selectedSpecs = this.state.selectedSpecs;
        selectedSpecs.push(newSpec);
        this.setState({
            selectedSpecs: selectedSpecs,
            selectedSpecsEmpty: false
        });
    }
}

export function getSpecName(specId) {
    for (var i = 0; i < this.props.optionsSpec.length; i++) {
        if (this.props.optionsSpec[i].value === specId) {
            return this.props.optionsSpec[i].label;
        }
    }
}

export function deleteSelectedSpec(id) {
    var selectedSpecs = this.deleteFromSpecsArrayById(this.state.selectedSpecs, id);
    selectedSpecs.length == 0 ? this.setState({selectedSpecsEmpty: true}) : this.setState({selectedSpecsEmpty: false});
    this.setState({
        selectedSpecs: selectedSpecs,
    });
}

export function deleteFromSpecsArrayById(array, id) {
    var i = 0;
    while (i < array.length) {
        if (array[i].speciality_id === id) {
            array.splice(i, 1);
            break
        }
        i++
    }
    return array;
}

export function valueExists(array, id) {
    for (var i = 0; i < array.length; i++) {
        if (array[i].speciality_id === id) return true
    }
    return false
}

export function renderSelectedSpecs() {
    console.log("renderSelectedSpecs");
    var deleteSelectedSpec = this.deleteSelectedSpec;
    var specNodes = this.state.selectedSpecs.map(function (spec) {
        return (<span key={spec.speciality_id}
                      onClick={deleteSelectedSpec.bind(null, spec.speciality_id)}>{spec.specName + ' X '}</span>);
    });
    return <div className="comment">{specNodes}</div>;
}

export function
