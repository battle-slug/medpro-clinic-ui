var React = require('react');
import {intersperse} from './utils.js'

var SpecialityList = React.createClass({
    render: function () {
        var specNodes = this.props.data.map(function (speciality) {
            return (
                <Speciality key={speciality.speciality_id} data={speciality.specName}>
                </Speciality>
            );
        });
        specNodes = intersperse(specNodes, ", ");

        return (
            <h2>{specNodes}</h2>
        );
    }
});


var Speciality = React.createClass({
    render: function () {
        return (
            <span>{this.props.data}</span>
        );
    }
});

module.exports = SpecialityList;