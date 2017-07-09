var React = require('react');
var moment = require('moment');
require('moment/locale/pt');
var Datetime = require('react-datetime');
import {setNewDoctor, setDoctorEdit} from './Actions.js'

var AddedVacation = React.createClass({

    deleteVacation: function (key) {
        if (this.props.isEditModule) {
            var tempDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
        }
        else {
            var tempDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        }

        for (var i = 0; i < tempDoctor.vacations.length; i++) {
            var day = tempDoctor.vacations[i];
            if (moment(day.startingdate).format("DD/MM/YYYY") === key) {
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
        this.props.updateCalendar();
    },

    render: function () {
        return (

            <div className="schedule__time-line">

                <div
                    className="schedule__item">{moment(this.props.data.startingdate).format("DD/MM/YYYY")}</div>
                <div
                    className="schedule__item">{moment(this.props.data.endingdate).format("DD/MM/YYYY")}</div>
                <a onClick={this.deleteVacation.bind(null, moment(this.props.data.startingdate).format("DD/MM/YYYY"))}
                   className="schedule__btn"><i className="fa fa-trash"
                                                aria-hidden="true"></i></a>
            </div>

        )
    }

});

var VacationsList = React.createClass({

    render: function () {
        var dispatch = this.props.dispatch;
        var isEditModule = this.props.isEditModule;
        var doctorEdit = this.props.doctorEdit;
        var newDoctor = this.props.newDoctor;
        var updateCalendar = this.props.updateCalendar;
        var vacationNodes = this.props.data.vacations.map(function (vacation) {
            return (
                <AddedVacation key={moment(vacation.startingdate).format("DD/MM/YYYY")}
                               data={vacation}
                               dispatch={dispatch}
                               doctorEdit={doctorEdit} newDoctor={newDoctor}
                               isEditModule={isEditModule}
                               updateCalendar={updateCalendar}>
                </AddedVacation>
            );
        });

        return (
            <div id="schedule__time">{vacationNodes}</div>
        )
    }

});

var VacationsComponent = React.createClass({

    getInitialState: function () {
        return ({
            //addedVacations: this.props.data.vacations == undefined || this.props.data.vacations
            // == null ? [] : this.props.data.vacations
        })
    },

    //componentWillReceiveProps: function (nextProps) {
    //    if (nextProps.doctorEdit.vacations != undefined && this.state.addedVacations != undefined
    // && this.state.addedVacations.length === 0) { this.setState({addedVacations:
    // nextProps.doctorEdit.vacations}); } },

    handleVacationStartChange (date) {
        console.log('handleVacationStartChange', date);
        this.setState({
            startingdate: moment(date)
        })
    },

    handleVacationEndChange (date) {
        console.log('handleVacationEndChange', date);
        this.setState({
            endingdate: moment(date)
        })
    },

    isVacationDateValid: function (current) {
        var yesterday = Datetime.moment().subtract(1, 'day');
        return current.isAfter(yesterday);
    },

    updateCalendar: function(vacations) {
        this.props.getCalendarData(this.props.data.schedule, vacations, this.props.month.month(), this.props.month.year());
    },

    overlapping: function () {
        var start = this.state.startingdate;
        var end = this.state.endingdate;
        for (var i = 0; i < this.props.data.vacations.length; i++) {
            var startOther = moment(this.props.data.vacations[i].startingdate);
            var endOther = moment(this.props.data.vacations[i].endingdate);
            if ((!start.isBefore(startOther) && start.isBefore(endOther))
                || (end.isAfter(startOther) && !end.isAfter(endOther))
                || (start.isBefore(startOther) && end.isAfter(endOther))) {
                console.log("overlapping!");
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
        }
        else {
            this.setState({
                endingdateWrong: false
            });
        }

        if (smthWrong) {
            return false
        }

        var startingdate = this.state.startingdate;
        var endingdate = this.state.endingdate;
        if (startingdate.isAfter(endingdate)) {
            this.setState({
                endingdateWrong: true, startingdateWrong: true
            });

            return false;
        }
        else {
            this.setState({
                endingdateWrong: false, startingdateWrong: false
            });
        }

        if (smthWrong) {
            return false
        }
        else {
            return true;
        }
    },

    addVacation: function () {
        console.log('addVacation');
        var allParamsSet = this.areAllParamsSet();
        if (allParamsSet) {
            var overlapping = this.overlapping();
            if (!overlapping) {

                var newVacation = {
                    startingdate: this.state.startingdate.toDate(),
                    endingdate: this.state.endingdate.toDate()

                };
                var addedVacations = (JSON.parse(JSON.stringify(this.props.data.vacations)));
                addedVacations.push(newVacation);
                this.setState({
                    startingdate: undefined, endingdate: undefined
                });

                this.updateDoctorWithVacations(addedVacations);

            }
            else {
                this.setState({
                    endingdateWrong: true, startingdateWrong: true
                })
            }
        }
    },

    updateDoctorWithVacations(newVacations) {
        console.log('updateDoctorWithVacations');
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
        this.updateCalendar(newVacations);

    },

    render: function () {
        return (


            <section className="vacation schedule">
                <div className="schedule__info">
                    <div className="schedule__info-title">Vacation</div>

                </div>

                <div className="schedule__block">
                    <div className="schedule__block-title">
                        <span>Escolha datas de férias</span>

                        <a className="tip" tabIndex="0">
                            <i className="fa fa-question-circle" aria-hidden="true"></i>
                            <span className="tip__text">Escolha data de início e data de término para cada período de férias e clique em Adicionar</span>
                        </a>
                    </div>

                    <div className="schedule__labels">
                        <div className="schedule__item">
                            <div>Inicio, eg 16/06/2016</div>
                        </div>
                        <div className="schedule__item">
                            <div>Fim, eg 23/06/2016</div>
                        </div>
                        <div className="schedule__btn"></div>
                    </div>

                    <div className="schedule__day">
                        <div className="schedule__item">

                            <Datetime onChange={this.handleVacationStartChange}
                                      isValidDate={this.isVacationDateValid}
                                      timeFormat={false} value={this.state.startingdate}
                                      locale="pt-pt"
                                      input={true}
                                      closeOnSelect={true}/>
                        </div>


                        <div className="schedule__item">
                            <Datetime onChange={this.handleVacationEndChange}
                                      isValidDate={this.isVacationDateValid}
                                      timeFormat={false} value={this.state.endingdate}
                                      locale="pt-pt"
                                      input={true}
                                      closeOnSelect={true}/>
                        </div>

                        <a onClick={this.addVacation} className="schedule__btn">Adicionar</a>
                    </div>

                    <VacationsList updateCalendar={this.updateCalendar}
                                   {...this.props}/>
                </div>

            </section>

        )
    }

});

module.exports = VacationsComponent;
