var React = require('react');
var moment = require('moment');

var LeftArrow = React.createClass({
    render: function () {

        return <span className="calendar-month__arrow-left" onClick={this.props.previous}></span>
    }
});

var LeftArrowEmpty = React.createClass({
    render: function () {
        return <span className="calendar-month__arrow-left invisible"></span>
    }
});

var Calendar = React.createClass({
    getInitialState: function () {
        return {
            month: this.props.selected.clone(),
            selected: this.props.selected.clone(),
            schedule: [{"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}, {
                "day_id": null,
                "dayNumber": 0,
                "intervals": [],
                "spans": []
            }, {"day_id": null, "dayNumber": 0, "intervals": [], "spans": []}],
            hours: []
        };
    },

    getData: function (schedule, vacations, month, year) {
        console.log(month, year);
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
                console.log("Received new schedule from the server", data);
                console.log("this.state.schedule[this.state.selected.date()] ", this.state.schedule[this.state.selected.date()]);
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
                console.error(this.props.url, status, err.toString());
                this.setState({schedule: [], hours: []});
            }.bind(this)
        });

    },

    computeScheduleOnServer(month, year) {


    },

    componentWillReceiveProps: function (nextProps) {
        console.log("componentWillReceiveProps");
        var prevSchedule = JSON.parse(JSON.stringify(this.props.doctorData.schedule));
        console.log("prevSchedule", prevSchedule);
        var nextSchedule = JSON.parse(JSON.stringify(nextProps.doctorData.schedule));
        console.log("nextSchedule", nextSchedule);
        if (prevSchedule != nextSchedule&&nextSchedule.days!=[]) {
            console.log("prevSchedule != nextSchedule");
            this.getData(nextProps.doctorData.schedule, nextProps.doctorData.vacations, this.state.month.month(), this.state.month.year());
        }
    },

    previous: function () {
        var month = this.state.month.add(-1, "M");
        this.getData(this.props.doctorData.schedule, this.props.doctorData.vacations, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    next: function () {
        var month = this.state.month.add(1, "M");
        this.getData(this.props.doctorData.schedule, this.props.doctorData.vacations, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    select: function (day) {
        console.log("select day ", day);
        this.setState({month: day.date, selected: day.date, hours: day.hours});
    },

    selectDate: function (dateTime, endTime) {
        this.setState({dateTime: dateTime, endTime: endTime})
    },

    selectHours: function (hour) {
        var selectedDate = moment(this.state.selected.format("YYYY-MM-DD") + '-' + hour.start, "YYYY-MM-DD-hh:mm");
        var endDate = moment(this.state.selected.format("YYYY-MM-DD") + '-' + hour.end, "YYYY-MM-DD-hh:mm");
        this.selectDate(selectedDate, endDate);
        this.setState({selectedHour: hour.start})

    },

    selectBusyHours: function (hour) {
        var selectedDate = this.state.selected.format("YYYY-MM-DD") + '-' + hour.start;
        this.props.loadSimilars(selectedDate)
    },

    render: function () {

        var leftArr;
        if (this.state.month.isAfter(this.props.selected, 'month')) {
            leftArr = <LeftArrow previous={this.previous}/>
        } else {
            leftArr = <LeftArrowEmpty />
        }

        return <div className="calendar">
            <div className="calendar__title">o seu calendário terá este aspeto</div>
            <div className="calendar-month">
                {leftArr}
                <span className="calendar-month__value">{this.renderMonthLabel()}</span>
                <span className="calendar-month__arrow-right" onClick={this.next}></span>
            </div>
            <DayNames />

            {this.props.clinic_id == null ? this.renderWeeks() : this.renderWeeks()}
            <div className="calendar__caption">Horário</div>
            <Times selectHours={this.selectHours} day={this.state.selected} hours={this.state.hours}
                   selectDate={this.selectDate}
                   selectBusyHours={this.selectBusyHours} selected={this.state.selectedHour}/>

            <div className="calendar-legend">
                <span className="calendar-legend__chosen">A sua marcação</span>
                <span className="calendar-legend__busy">Ocupado</span>
                <span className="calendar-legend__empty">Vasio</span>
            </div>
        </div>;
    },

    renderWeeks: function () {


        var weeks = [],
            done = false,
            date = this.state.month.clone().startOf("month").add("w" - 1).startOf('isoWeek'),
            monthIndex = date.month(),
            count = 0;
        while (!done) {
            weeks.push(<Week key={date.toString()} date={date.clone()} month={this.state.month} select={this.select}
                             selected={this.state.selected} schedule={this.state.schedule}/>);
            date.add(1, "w");
            done = count++ > 2 && monthIndex !== date.month();
            monthIndex = date.month();
        }

        return weeks;
    },

    renderMonthLabel: function () {
        return <span>{this.state.month.format("MMMM, YYYY")}</span>;
    }
});

var DayNames = React.createClass({
    render: function () {
        return <div className="calendar-week">
            <div className="calendar-week__day">{moment.weekdaysShort()[1]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[2]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[3]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[4]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[5]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[6]}</div>
            <div className="calendar-week__day">{moment.weekdaysShort()[0]}</div>
        </div>;
    }
});


var Times = React.createClass({

    render: function () {
        var handleClick = this.props.selectHours;
        var selected = this.props.selected;
        var hourNodes = this.props.hours.map(function (hour) {
            return (
                <div key={hour.text} className="calendar-times__time">
                    <div className="status"></div>
                    <div className="period">{hour.text}</div>
                </div>
            );
        });

        return (
            <div className="calendar-times">
                {hourNodes}
            </div>
        );
    }
});

var Week = React.createClass({
    render: function () {
        var days = [],
            date = this.props.date,
            month = this.props.month;

        for (var i = 0; i < 7; i++) {
            var day = {
                name: date.format("dd").substring(0, 1),
                number: date.date(),
                isPast: date.isBefore(new Date(), "day"),
                isCurrentMonth: date.month() === month.month(),
                isToday: date.isSame(new Date(), "day"),
                date: date
            };

            if (this.props.schedule.length === 0) {
                days.push(<div key={day.date.toString()}
                               className="calendar-week__day busy">{day.number}</div>);
            }
            else if
            (day.isCurrentMonth && day.isPast) {

                days.push(<div key={day.date.toString()}
                               className="calendar-week__day another-month">{day.number}</div>);
            }

            else if (day.isCurrentMonth && this.props.schedule.length < day.number) {
                console.log("day.isCurrentMonth && this.props.schedule.length < day.number", day.number, this.props.schedule.length);

            }

            else if (day.isCurrentMonth && this.props.schedule[day.number - 1].spans.length === 0) {
                days.push(<div key={day.date.toString()}
                               className={"calendar-week__day busy"  + (day.isToday ? " today" : "")}>{day.number}</div>);
            }

            else if (!day.isCurrentMonth) {
                days.push(<div key={day.date.toString()}
                               className="calendar-week__day another-month">{day.number}</div>);
            }

            else {
                day.hours = this.props.schedule[day.number - 1].spans;
                days.push(<div key={day.date.toString()}
                               className={"calendar-week__day" + (day.date.isSame(this.props.selected) ? " chosen" :"") + (day.isToday ? " today" : "") + (day.isCurrentMonth ? "" : " another-month")}
                               onClick={this.props.select.bind(null, day)}>{day.number}</div>);
            }


            date = date.clone();
            date.add(1, "d");

        }


        return <div className="calendar-week" key={days[0].toString()}>
            {days}
        </div>
    }
});

module.exports = Calendar;