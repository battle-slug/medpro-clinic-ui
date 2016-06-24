var React = require('react');
var ReactDOM = require('react-dom');
var Router = require('react-router').Router;
var Select = require('react-select');
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');
import {setNewDoctor, setDoctorEdit} from './actions.js'

var AddedVacation = React.createClass({

    deleteVacation: function (key) {
        console.log("deleteVacation ", key);
        if (this.props.isEditModule) {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
        }
        else {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        }


        for (var i = 0; i < tempDoctor.vacations.length; i++) {
            var day = tempDoctor.vacations[i];
            if (day.startingdate.format('dd/mm/YYYY') === key) {
                tempDoctor.vacations.splice(i, 1);
                break;
            }
        }
        if (this.props.isEditModule) {
            this.props.dispatch(setDoctorEdit(tempDoctor))
        }
        else {
            this.props.dispatch(setNewDoctor(tempDoctor))
        }
    },

    render: function () {
        console.log("Rendering Vacation doctorEdit", this.props.doctorEdit);
        console.log("Rendering Vacation  newDoctor", this.props.newDoctor);
        return (

            <div className="schedule-block-time">

                <div className="schedule-block__item">{this.props.data.startingdate.format('dd/mm/YYYY')}</div>
                <div className="schedule-block__item">{this.props.data.endingdate.format('dd/mm/YYYY')}</div>
                <a onClick={this.deleteVacation.bind(null, this.props.data.startingdate.format('dd/mm/YYYY'))}
                   className="schedule-block__btn"><i className="fa fa-trash"
                                                      aria-hidden="true"></i></a>
            </div>

        )
    }

});


var VacationsList = React.createClass({

    //render: function () {
    //    console.log("VacationsList", this.props.data.vacations);
    //    var dispatch = this.props.dispatch;
    //    var isEditModule = this.props.isEditModule;
    //    var doctorEdit = this.props.doctorEdit;
    //    var newDoctor = this.props.newDoctor;
    //    var vacationNodes = this.props.data.vacations.map(function (vacation) {
    //        console.log("VacationsList mapping", vacation);
    //        return (
    //            <AddedVacation key={vacation.startingdate.format('dd/mm/YYYY')} data={vacation} dispatch={dispatch}
    //                           doctorEdit={doctorEdit} newDoctor={newDoctor} isEditModule={isEditModule}>
    //            </AddedVacation>
    //        );
    //    });
    //
    //    return (
    //        <div id="list-of-vacations">{vacationNodes}</div>
    //    )
    //}

    render: function () {
        console.log("VacationsList", this.props.data.vacations);
        var dispatch = this.props.dispatch;
        var isEditModule = this.props.isEditModule;
        var doctorEdit = this.props.doctorEdit;
        var newDoctor = this.props.newDoctor;
        var vacationNodes = this.props.data.vacations.map(function (vacation) {
            console.log("VacationsList mapping", vacation);
            return (
              1
            );
        });

        return (
            <div id="list-of-vacations">{vacationNodes}</div>
        )
    }



});

var VacationsComponent = React.createClass({


    getInitialState: function () {
        return ({
            addedVacations: this.props.data.vacations == undefined || this.props.data.vacations == null ? [] : this.props.data.vacations
        })
    },

    //componentWillReceiveProps: function (nextProps) {
    //    if (nextProps.doctorEdit.vacations != undefined && this.state.addedVacations != undefined && this.state.addedVacations.length === 0) {
    //        this.setState({addedVacations: nextProps.doctorEdit.vacations});
    //    }
    //},

    handleVacationStartChange (date) {

        this.setState({
            startingdate: date
        })
    },

    handleVacationEndChange (date) {

        this.setState({
            endingdate: date
        })
    },

    isVacationDateValid: function (current) {
        var yesterday = Datetime.moment().subtract(1, 'day');
        return current.isAfter(yesterday);
    },


    overlapping: function () {
        var start = this.state.startingdate;
        var end = this.state.endingdate;
        for (var i = 0; i < this.state.addedVacations.length; i++) {
            var startOther = this.state.addedIntervals[i].startingdate;
            var endOther = this.state.addedIntervals[i].endingdate;
            if ((!start.isBefore(startOther) && start.isBefore(endOther)) || (end.isAfter(startOther) && !end.isAfter(endOther)) || (start.isBefore(startOther) && end.isAfter(endOther))) {
                return true;
            }
        }
        return false;
    },

    areAllParamsSet: function () {
        var smthWrong = false;
        if (this.state.startingdate === undefined || this.state.startingdate == '') {
            this.setState({
                startingdateWrong: true
            });
            smthWrong = true;
        }
        else {
            this.setState({
                startingdateWrong: false
            });
        }
        if (this.state.endingdate === undefined || this.state.endingdate == '') {
            this.setState({
                endingdateWrong: true
            });
            smthWrong = true;
        } else {
            this.setState({
                endingdateWrong: false
            });
        }


        var startingdate = this.state.startingdate;
        var endingdate = this.state.endingdate;
        if (!startingdate.isBefore(endingdate)) {
            this.setState({
                endingdateWrong: true,
                startingdateWrong: true
            });

            return false;
        } else {
            this.setState({
                endingdateWrong: false,
                startingdateWrong: false
            });
        }

        if (smthWrong) {
            return false
        } else {
            return true;
        }
    },

    addVacation: function () {
        var allParamsSet = this.areAllParamsSet();
        if (allParamsSet) {
            var overlapping = this.overlapping();
            if (!overlapping) {

                var newVacation = {
                    startingdate: this.state.startingdate,
                    endingdate: this.state.endingdate

                };
                var addedVacations = (JSON.parse(JSON.stringify(this.state.addedVacations)));
                addedVacations.push(newVacation);
                this.setState({
                    startingdate: undefined,
                    endingdate: undefined,
                });

                this.updateDoctorWithVacations(addedVacations);

            }
            else {
                this.setState({
                    endingdateWrong: true,
                    startingdateWrong: true
                })
            }
        }
    },


    updateDoctorWithVacations(newVacations) {

        var tempDoctor;
        if (this.props.isEditModule) {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
        }
        else {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        }

        tempDoctor.vacations = newVacations;

        if (this.props.isEditModule) {
            this.props.dispatch(setDoctorEdit(tempDoctor))
        }
        else {
            this.props.dispatch(setNewDoctor(tempDoctor))
        }
        this.setState({addedVacations: newVacations});

    },

    render: function () {
        return (


            <section className="vacation schedule">
                <div className="schedule-info">
                    <div className="schedule-info__title">Vacation</div>

                </div>

                <div className="schedule-block">
                    <div className="schedule-block-title">
                        <span>Choose your dates</span>

                        <a className="tip" tabIndex="0">
                            <i className="fa fa-question-circle" aria-hidden="true"></i>
                            <span className="tip__text">Write your tip here</span>
                        </a>
                    </div>

                    <div className="schedule-block-labels">
                        <div className="schedule-block__item">
                            <div>Inicio, eg 16/06/2016</div>
                        </div>
                        <div className="schedule-block__item">
                            <div>Fim, eg 23/06/2016</div>
                        </div>
                        <div className="schedule-block__btn"></div>
                    </div>

                    <div className="schedule-block-day">
                        <div className="schedule-block__item">

                            <Datetime onChange={this.handleVacationStartChange}
                                      isValidDate={this.isVacationDateValid}
                                      timeFormat={false} value={this.state.startingdate}
                                      locale="pt-pt"
                                      closeOnSelect={false}/>
                        </div>


                        <div className="schedule-block__item">
                            <Datetime onChange={this.handleVacationEndChange}
                                      isValidDate={this.isVacationDateValid}
                                      timeFormat={false} value={this.state.endingdate}
                                      locale="pt-pt"
                                      closeOnSelect={true}/>
                        </div>

                        <a onClick={this.addVacation} className="schedule-block__btn">Adicionar</a>
                    </div>



                </div>
                <VacationsList vacations = {this.state.addedVacations} {...this.props}/>
            </section>

        )
    }

});

module.exports
    =
    VacationsComponent;