var React = require('react');
var ReactDOM = require('react-dom');
var Select = require('react-select');
var moment = require('moment');
require('moment/locale/pt');
import Calendar from './Calendar.js'
import {setServices,setSelectedSpecs,setDescription,setStartedWorking,setPrice, setAddDoctor, setNewDoctor, setDoctorEdit} from './Actions.js'
import {EMPTY_SCHEDULE} from './constants.js'

var AddedDaySchedule = React.createClass({
    render: function () {
        return (
            <div
                className={this.props.data.doctorprofile_id===this.props.doctorEdit.doctorprofile_id?"schedule__time-line":"schedule__time-line disabled"}>
                <div className="schedule__day-title"></div>
                <div className="schedule__item">{this.props.data.start}</div>
                <div className="schedule__item">{this.props.data.end}</div>
                <div className="schedule__item schedule__item--interval">
                    {this.props.data.length} min
                </div>
                <div className="schedule__item">{this.props.data.startBreak}</div>
                <div className="schedule__item">{this.props.data.endBreak}</div>
                {this.props.data.doctorprofile_id === this.props.doctorEdit.doctorprofile_id ?
                    <a onClick={this.props.deleteDay.bind(null, this.props.data.start+this.props.data.end)}
                       className="schedule__btn"><i
                        className="fa fa-trash"
                        aria-hidden="true"></i></a> : <a className="schedule__btn"><i
                    className="fa fa-trash"
                    aria-hidden="true"></i></a>}
            </div>
        )
    }
});

var AddedDayScheduleList = React.createClass({
    render: function () {
        var dispatch = this.props.dispatch;
        var deleteDay = this.props.deleteDay;
        var doctorEdit = this.props.doctorEdit;
        var newDoctor = this.props.newDoctor;
        var dayScheduleNodes = this.props.data.map(function (daySchedule) {
            return (
                <AddedDaySchedule key={daySchedule.start+daySchedule.end} data={daySchedule} dispatch={dispatch}
                                  doctorEdit={doctorEdit} newDoctor={newDoctor}
                                  deleteDay={deleteDay}>
                </AddedDaySchedule>
            );
        });

        return (
            <div className='schedule__time'>{dayScheduleNodes}</div>
        )
    }
});

var IntervalLabels = React.createClass({
    render: function () {
        return (
            <div className="schedule__labels">
                <div className="schedule__day-title"></div>
                <div className="schedule__item">
                    <div>Inicio, e.g. 09:00</div>
                </div>
                <div className="schedule__item">
                    <div>Fim, e.g. 20:00</div>
                </div>
                <div className="schedule__item schedule__item--interval">
                    <div>Intervalo, minutes, e.g. 60</div>
                </div>
                <div className="schedule__item">
                    <div>Inicio do intervalo, , e.g. 13:30</div>
                </div>
                <div className="schedule__item">
                    <div>Fim do intervalo, e.g. 14:30</div>
                </div>
                <div className="schedule__btn"></div>
            </div>
        )
    }
});


var DayList = React.createClass({
    render: function () {
        var dayNames = ['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SAB'];
        var dayNodes = [];
        var dispatch = this.props.dispatch;
        var isEditModule = this.props.isEditModule;
        var newDoctor = this.props.newDoctor;
        var doctorEdit = this.props.doctorEdit;
        var doctorData = this.props.data;
        if (!this.props.even) {
            for (var i = 1; i < 8; i++) {
                dayNodes.push(<Day key={i} dayNumber={i} dayName={dayNames[i%7]} dispatch={dispatch}
                                   isEditModule={isEditModule}
                                   newDoctor={newDoctor} doctorEdit={doctorEdit} doctorData={doctorData}/>);
            }
        } else {
            for (i = 8; i < 15; i++) {
                dayNodes.push(<Day key={i} dayNumber={i} dayName={dayNames[i%7]} dispatch={dispatch}
                                   isEditModule={isEditModule}
                                   newDoctor={newDoctor} doctorEdit={doctorEdit} doctorData={doctorData}/>);
            }
        }
        return (
            <div>{dayNodes}</div>
        )
    }
});


var Day = React.createClass({

    getInitialState: function () {

        return ({
            addedIntervals: []
        })
    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.doctorData.allIntervals != undefined && this.state.addedIntervals != undefined && this.state.addedIntervals.length === 0) {
            var days = nextProps.doctorData.allIntervals;
            var addedIntervals = [];
            for (var i = 0; i < days.length; i++) {
                if (days[i].dayNumber === this.props.dayNumber) {

                    addedIntervals = addedIntervals.concat(days[i].intervals);
                }
            }
            this.setState({addedIntervals: addedIntervals});
        }
    },

    areAllParamsSet: function () {
        var smthWrong = false;
        if (this.state.begin === undefined || this.state.begin == '') {
            this.setState({
                beginWrong: true
            });
            smthWrong = true;
        }
        else {
            this.setState({
                beginWrong: false
            });
        }
        if (this.state.end === undefined || this.state.end == '') {
            this.setState({
                endWrong: true
            });
            smthWrong = true;
        } else {
            this.setState({
                endWrong: false
            });
        }
        if (this.state.interval === undefined || this.state.interval == '') {
            this.setState({
                intervalWrong: true
            });
            smthWrong = true;
        } else {
            this.setState({
                intervalWrong: false
            });
        }
        if (smthWrong) return false;


        var begin = moment(this.state.begin, 'hh:mm');
        var end = moment(this.state.end, 'hh:mm');
        if (!begin.isBefore(end)) {
            this.setState({
                endWrong: true,
                beginWrong: true
            });

            return false;
        } else {
            this.setState({
                endWrong: false,
                beginWrong: false
            });
        }
        var interval = end.diff(begin, 'minutes');
        if (interval < this.state.interval) {
            this.setState({
                intervalWrong: true
            });
            return false;
        }
        else {
            this.setState({
                intervalWrong: false
            });
        }
        if ((this.state.beginInterval === undefined || this.state.beginInterval == '') && (this.state.endInterval != undefined && this.state.endInterval != '')) {
            this.setState({
                beginIntervalWrong: true
            });
            smthWrong = true;

        }
        else {
            this.setState({
                beginIntervalWrong: false
            });
        }
        if ((this.state.beginInterval != undefined && this.state.beginInterval != '') && (this.state.endInterval === undefined || this.state.endInterval == '')) {
            this.setState({
                endIntervalWrong: true
            });
            smthWrong = true;
        } else {
            this.setState({
                endIntervalWrong: false
            });
        }

        if (this.state.beginInterval != undefined && this.state.beginInterval != '' && this.state.endInterval != undefined && this.state.endInterval != '') {
            var beginInterval = moment(this.state.beginInterval, 'hh:mm');
            var endInterval = moment(this.state.endInterval, 'hh:mm');
            if (!beginInterval.isBefore(endInterval) || !begin.isBefore(beginInterval) || beginInterval.isAfter(end)) {
                this.setState({
                    beginIntervalWrong: true
                });
                smthWrong = true;
            }
            else {
                this.setState({
                    beginIntervalWrong: false
                });
            }
            if (!endInterval.isBefore(end) || !begin.isBefore(endInterval)) {
                this.setState({
                    endIntervalWrong: true
                });
                smthWrong = true;
            } else {
                this.setState({
                    endIntervalWrong: false
                });
            }
        }
        if (smthWrong) {
            return false
        } else {
            return true;
        }
    },

    overlapping: function () {
        var start = moment(this.state.begin, 'hh:mm');
        var end = moment(this.state.end, 'hh:mm');
        for (var i = 0; i < this.state.addedIntervals.length; i++) {
            var startOther = moment(this.state.addedIntervals[i].start, 'hh:mm');
            var endOther = moment(this.state.addedIntervals[i].end, 'hh:mm');
            if ((!start.isBefore(startOther) && start.isBefore(endOther)) || (end.isAfter(startOther) && !end.isAfter(endOther)) || (start.isBefore(startOther) && end.isAfter(endOther))) {
                return true;
            }
        }
        return false;
    },

    addDay: function () {
        var allParamsSet = this.areAllParamsSet();
        if (allParamsSet) {
            var overlapping = this.overlapping();
            if (!overlapping) {

                var spans = this.getSpans();
                var newInterval = {
                    start: this.state.begin,
                    end: this.state.end,
                    length: this.state.interval,
                    startBreak: this.state.beginInterval === undefined || this.state.beginInterval == '' ? null : this.state.beginInterval,
                    endBreak: this.state.endInterval === undefined || this.state.endInterval == '' ? null : this.state.endInterval,
                    spans: spans,
                    doctorprofile_id: this.props.doctorEdit.doctorprofile_id
                };
                var addedIntervals = (JSON.parse(JSON.stringify(this.state.addedIntervals)));
                addedIntervals.push(newInterval);
                this.setState({
                    begin: undefined,
                    end: undefined,
                    interval: undefined,
                    beginInterval: undefined,
                    endInterval: undefined
                });
                ReactDOM.findDOMNode(this.refs.begin).value = "";
                ReactDOM.findDOMNode(this.refs.end).value = "";
                ReactDOM.findDOMNode(this.refs.interval).value = "";
                ReactDOM.findDOMNode(this.refs.beginInterval).value = "";
                ReactDOM.findDOMNode(this.refs.endInterval).value = "";
                this.updateDoctorWithIntervals(addedIntervals);
            }
            else {
                this.setState({
                    beginWrong: true,
                    endWrong: true,
                    intervalWrong: true,
                    beginIntervalWrong: true,
                    endIntervalWrong: true
                })
            }
        }
    },

    deleteDay: function (key) {
        var addedIntervals = (JSON.parse(JSON.stringify(this.state.addedIntervals)));
        for (var i = 0; i < addedIntervals.length; i++) {
            var day = addedIntervals[i];
            if (day.start + day.end === key) {
                addedIntervals.splice(i, 1);
                break;
            }
        }
        this.updateDoctorWithIntervals(addedIntervals);
    },

    updateDoctorWithIntervals(newIntervals) {
        var tempDay = {dayNumber: this.props.dayNumber, intervals: newIntervals};
        var tempDoctor;
        if (this.props.isEditModule) {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.doctorEdit)));
        }
        else {
            tempDoctor = (JSON.parse(JSON.stringify(this.props.newDoctor)));
        }
        if (tempDoctor.schedule === "" || tempDoctor.schedule === undefined || tempDoctor.schedule === null) {
            // console.log("schedule is emptly, creating new");
            var schedule = {days: []};
            schedule.days.push(tempDay);
            tempDoctor.schedule = schedule;
        }
        else {
            var days = tempDoctor.schedule.days;
            var changed = false;
            for (var j = 0; j < days.length; j++) {
                if (days[j].dayNumber === this.props.dayNumber) {
                    tempDay.intervals.length == 0 ? days.splice(j, 1) : days.splice(j, 1, tempDay);
                    changed = true;
                    break;
                }
            }
            if (!changed) {
                days.push(tempDay);
            }
            // console.log("schedule is not empty, putting new intervals to the current day");
        }
        for (var i = tempDoctor.allIntervals.length - 1; i >= 0; i--) {
            // console.log("tempDoctor.allIntervals[i]", i, tempDoctor.allIntervals[i]);
            if (tempDoctor.allIntervals[i].dayNumber == this.props.dayNumber) {
                tempDoctor.allIntervals.splice(i, 1);
            }
        }
        tempDoctor.allIntervals.push(tempDay);

        if (this.props.isEditModule) {
            this.props.dispatch(setDoctorEdit(tempDoctor))
        }
        else {
            this.props.dispatch(setNewDoctor(tempDoctor))
        }
        this.setState({addedIntervals: newIntervals});

    },


    getSpans: function () {

        var spans = this.fillSpans(this.state.begin, this.state.beginInterval === undefined || this.state.beginInterval == '' ? this.state.end : this.state.beginInterval);
        if (this.state.beginInterval != undefined && this.state.beginInterval != '' && this.state.endInterval != undefined && this.state.endInterval != '') {
            spans = spans.concat(this.fillSpans(this.state.endInterval, this.state.end));
        }
        return spans;
    },

    fillSpans: function (start, end) {
        var spans = [];
        var start = moment(start, 'HH:mm');
        var end = moment(end, 'HH:mm');
        while (!start.isAfter(end)) {
            var spanEnd = moment(start).add(this.state.interval, 'minutes');
            if (!spanEnd.isAfter(end)) {
                var span = {
                    start: start.format('HH:mm'),
                    end: spanEnd.format('HH:mm'),
                    text: start.format('HH:mm')+'-'+spanEnd.format('HH:mm')
                }
                spans.push(span);
            }
            start = spanEnd;
        }
        return spans;
    },


    checkTimeFormat: function (fieldName, event) {
        var tempVal = event.target.value.trim();
        tempVal = tempVal.trim();
        if (fieldName != 'interval' && !/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/.test(tempVal) && tempVal != '') {
            this.setState({
                [fieldName + 'Wrong']: true
            })
        }
        else if (fieldName != 'interval') {
            this.setState({
                [fieldName + 'Wrong']: false,
                [fieldName]: tempVal
            })
        } else if (!/^[1-9][0-9]$/.test(tempVal) && tempVal != '') {
            this.setState({
                [fieldName + 'Wrong']: true
            })
        }
        else {
            this.setState({
                [fieldName + 'Wrong']: false,
                [fieldName]: tempVal
            })
        }
    },

    render: function () {

        // var redBorder = {
        //     boxShadow: 'inset 0 0 0 1px red'
        // };
        return (
            <div>
                <div className="schedule__day">
                    <label className="schedule__day-title" htmlFor="monday-begin-left">{this.props.dayName}</label>

                    <div className={this.state.beginWrong ? "schedule__item invalid-input" : "schedule__item"}>
                        <input type="text" name="begin" id="monday-begin-left"
                               onChange={this.checkTimeFormat.bind(this, 'begin')} placeholder='00:00' ref="begin"/>
                    </div>

                    <div className={this.state.endWrong ? "schedule__item invalid-input" : "schedule__item"}>
                        <input type="text" name="end" id="monday-end-left"
                               onChange={this.checkTimeFormat.bind(this, 'end')} placeholder='00:00' ref="end"/>
                    </div>

                    <div className={this.state.intervalWrong ? "schedule__item schedule__item--interval invalid-input" : "schedule__item schedule__item--interval"}>
                        <input type="text" name="interval" id="monday-interval-left"
                               onChange={this.checkTimeFormat.bind(this, 'interval')} placeholder='00' ref="interval"/>
                    </div>

                    <div className={this.state.beginIntervalWrong ? "schedule__item invalid-input" : "schedule__item"}>
                        <input type="text" name="begin-interval" id="monday-begin-interval-left"
                               onChange={this.checkTimeFormat.bind(this, 'beginInterval')} placeholder='00:00'
                               ref="beginInterval"/>
                    </div>

                    <div className={this.state.endIntervalWrong ? "schedule__item invalid-input" : "schedule__item"}>
                        <input type="text" name="end-interval" id="monday-end-interval-left"
                               onChange={this.checkTimeFormat.bind(this, 'endInterval')} placeholder='00:00'
                               ref="endInterval"/>
                    </div>
                    <a onClick={this.addDay} className="schedule__btn">Adicionar</a>

                </div>
                <AddedDayScheduleList data={this.state.addedIntervals} {...this.props} deleteDay={this.deleteDay}/>
            </div>
        )
    }
});


var Horario = React.createClass({

    getInitialState: function () {

        return {
            wrongFields: {
                //doctorProfileId: this.props.data.doctorProfileId ? false : true,
                //'patient.name': true,
                //'patient.address': true,
                //'patient.insuranceNumber': true,
                //'patient.birthDate': true,
                //'patient.phone': true,
                //'patient.email': true,
                //'time': true
            },
            //month: moment(),
            //selectedDate: moment().startOf("day"),
            //hours: [],
            schedule: EMPTY_SCHEDULE,
            month: moment(),
            selectedDate: moment().startOf("day"),
            hours: [],

        }
    },

    componentWillReceiveProps: function (nextProps) {
        // console.log("componentWillReceiveProps");
        var prevSchedule = JSON.parse(JSON.stringify(this.props.data.schedule));
        // console.log("prevSchedule", prevSchedule);
        var nextSchedule = JSON.parse(JSON.stringify(nextProps.data.schedule));
        // console.log("nextSchedule", nextSchedule);
        if (prevSchedule != nextSchedule && nextSchedule.days.length>0) {
            // console.log("prevSchedule != nextSchedule");
            this.getCalendarData(nextProps.data.schedule, nextProps.data.vacations, this.state.month.month(), this.state.month.year());
        }
    },

    previousMonth: function () {
        if (this.props.isDisabled) {
            return;
        }
        var month = this.state.month.add(-1, "M");
        this.getCalendarData(this.props.data.schedule,this.props.data.vacations, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    nextMonth: function () {
        if (this.props.isDisabled) {
            return;
        }
        var month = this.state.month.add(1, "M");
        this.getCalendarData(this.props.data.schedule, this.props.data.vacations, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    selectDate: function (day) {
        if (this.props.isDisabled) {
            return;
        }
        this.setState({month: day.date, selectedDate: day.date, hours: day.hours});
        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = null;
        tempData.endTime = null;
        this.props.data.id === undefined || this.props.data.id === null ? this.props.dispatch(setNewAppointment(tempData)) : this.props.dispatch(setEditAppointment(tempData));
    },

    selectTime: function (hour) {
        if (this.props.isDisabled) {
            return;
        }
        var startDate = moment(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.start + '+0000', "YYYY-MM-DD-HH:mm Z");

        var endDate = moment(this.state.selectedDate.format("YYYY-MM-DD") + '-' + hour.end + '+0000', "YYYY-MM-DD-HH:mm Z");

        var tempData = (JSON.parse(JSON.stringify(this.props.data)));
        tempData.startTime = startDate.toDate();
        tempData.endTime = endDate.toDate();
        var tempWrongFields = JSON.parse(JSON.stringify(this.state.wrongFields));
        tempWrongFields.time = false;
        this.props.data.id === undefined || this.props.data.id === null ? this.props.dispatch(setNewAppointment(tempData)) : this.props.dispatch(setEditAppointment(tempData));
        this.setState({selectedTime: hour.start, wrongFields: tempWrongFields})
    },

    getCalendarData: function (schedule, vacations, month, year) {
        // console.log(month, year);
        //var el = document.getElementById("spinner");
        //el.classList.remove("invisible");
        var tokenValue = $("meta[name='_csrf']").attr("content");
        $.ajax({
            url: "/api/getProspectSchedule?month=" + month + "&year=" + year,
            dataType: 'json',
            headers: {
                'Accept': 'application/json',
                'Content-Type': 'application/json',
                'X-CSRF-TOKEN': tokenValue
            },
            type: 'POST',
            data: JSON.stringify({schedule: schedule, vacations: vacations}),
            cache: false,
            success: function (data) {
                //el.classList.add("invisible");
                // console.log("Received new schedule from the server", data);

                this.setState({
                    schedule: data,
                    hours: this.state.selected == undefined ? [] : data[this.state.selected.date() - 1].spans
                });
            }.bind(this),
            error: function (xhr, status, err) {
                //el.classList.add("invisible");
                //for (var key in err) {
                var node = document.createElement("LI");
                var textnode = document.createTextNode("Error getting schedule");
                node.appendChild(textnode);
                document.getElementById("alert-fail-messages").appendChild(node);
                //}
                var alertElement = document.getElementById("alert-fail");
                alertElement.classList.remove("invisible");
                // console.error(this.props.url, status, err.toString());
                this.setState({schedule: [], hours: []});
            }.bind(this)
        });

    },

    render: function () {

        return (

            <section className="schedule">

                <div className="schedule__info">
                    <div className="schedule__info-title">Hórario</div>
                    <div className="schedule__info-text">Hoje está {moment().format("dddd, Do MMMM YYYY")}. Esta
                        semama é
                        SEMANA {moment().isoWeeksInYear() % 2 == 0 ? 'PAR' : 'IMPAR'}
                    </div>
                </div>

                <div className="schedule__block schedule__block--left">
                    <div className="schedule__block-title"><span>Semana par</span><a className="tip"
                                                                                    tabIndex="0">
                        <i className="fa fa-question-circle" aria-hidden="true"></i>
                        <span className="tip__text">A semana é um período de tempo correspondente a um grupo de sete dias, que é o tempo de duração aproximadode uma fase lunar (¼ de ciclo lunar). Porém, a origem da expressão é mais recente e vem do latim septimana, que significava sete manhãs.</span>
                    </a></div>
                    <IntervalLabels/>
                    <DayList even={true} {...this.props}/>
                </div>

                <div className="schedule__block schedule__block--right">
                    <div className="schedule__block-title"><span>Semana impar</span><a className="tip"
                                                                                      tabIndex="0">
                        <i className="fa fa-question-circle" aria-hidden="true"></i>
                        <span className="tip__text">A semana é um período de tempo correspondente a um grupo de sete dias, que é o tempo de duração aproximadode uma fase lunar (¼ de ciclo lunar). Porém, a origem da expressão é mais recente e vem do latim septimana, que significava sete manhãs.</span>
                    </a></div>
                    <IntervalLabels/>
                    <DayList even={false} {...this.props}/>
                </div>

                <Calendar selectDate={this.selectDate}
                          nextMonth={this.nextMonth}
                          previousMonth={this.previousMonth}
                          selectTime={this.selectTime}
                          selectedTime={this.state.selectedTime}
                          schedule={this.state.schedule}
                          hours={this.state.hours}
                          month={this.state.month}
                          selectedDate={this.state.selectedDate}
                          invalidInput={this.state.wrongFields.time}
                          forEdit={true}/>

            </section>

        );
    }
});

module.exports = Horario;
