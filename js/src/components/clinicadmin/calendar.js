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

    getData: function (clinic_id, doctor_id, month, year) {
        $.ajax({
            url: "/api/schedule?doctor=" + doctor_id + "&clinic=" + clinic_id + "&month=" + month + "&year=" + year,
            dataType: 'json',
            cache: false,
            success: function (data) {
                this.setState({schedule: data});
            }.bind(this),
            error: function (xhr, status, err) {
                console.error(this.props.url, status, err.toString());
                this.setState({schedule: [], hours: []});
            }.bind(this)
        });

    },

    componentWillReceiveProps: function (nextProps) {
        if (nextProps.clinic_id != null && nextProps.clinic_id != this.props.clinic_id) {
            this.getData(nextProps.clinic_id, nextProps.doctor_id, this.state.month.month(), this.state.month.year());
        }
        if (nextProps.clinic_id != this.props.clinic_id) {
            this.setState({
                hours: []
            })
        }
    },

    previous: function () {
        var month = this.state.month.add(-1, "M");
        this.getData(this.props.clinic_id, this.props.doctor_id, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    next: function () {
        var month = this.state.month.add(1, "M");
        this.getData(this.props.clinic_id, this.props.doctor_id, month.month(), month.year());
        this.setState({month: month, hours: []});
    },

    select: function (day) {
        this.setState({month: day.date, selected: day.date, hours: day.hours});
    },

    selectHours: function (hour) {
        var selectedDate = moment(this.state.selected.format("YYYY-MM-DD") + '-' + hour.start, "YYYY-MM-DD-hh:mm");
        var endDate = moment(this.state.selected.format("YYYY-MM-DD") + '-' + hour.end, "YYYY-MM-DD-hh:mm");
        this.props.selectDate(selectedDate, endDate);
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
                   selectDate={this.props.selectDate}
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
        var handleBusy = this.props.selectBusyHours;
        var selected = this.props.selected;
        var hourNodes = this.props.hours.map(function (hour) {
            return (
                <div key={hour.text} className="calendar-times__time">
                    <div className={hour.busy ? "status busy" : hour.start===selected? "status greenyellow":"status"}
                         onClick={hour.busy ? handleBusy.bind(null, hour) : handleClick.bind(null, hour)}></div>
                    <div className="period">8.00-9.00</div>
                </div>
            );
        });

        return (
            <div className="calendar-times">
                <div className="calendar-times block-1">
                    {hourNodes}
                </div>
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