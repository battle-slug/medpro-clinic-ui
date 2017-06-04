var React = require('react');
var moment = require('moment');
require('moment/locale/pt');
var LeftArrow = React.createClass({
    render: function () {

        return <span className="calendar-month__arrow-left"
                     onClick={this.props.previousMonth}></span>
    }
});

var LeftArrowEmpty = React.createClass({
    render: function () {
        return <span className="calendar-month__arrow-left invisible"></span>
    }
});

var Calendar = React.createClass({
    getInitialState: function () {
        return {};
    },

    render: function () {
        console.log("This.props in calendar", this.props);
        var leftArr;
        if (this.props.month.isAfter(moment(), 'month')) {
            leftArr = <LeftArrow previousMonth={this.props.previousMonth}/>
        }
        else {
            leftArr = <LeftArrowEmpty />
        }

        return <div className={this.props.invalidInput?'calendar invalid-input':'calendar'}>
            <div className="calendar__title">o seu calendário terá este aspeto</div>
            <div className="calendar-month">
                {leftArr}
                <span className="calendar-month__value">{this.renderMonthLabel()}</span>
                <span className="calendar-month__arrow-right" onClick={this.props.nextMonth}></span>
            </div>
            <DayNames />

            {this.props.clinic_id == null ? this.renderWeeks() : this.renderWeeks()}
            <div className="calendar__caption">Horário</div>
            <Times selectTime={this.props.selectTime} day={this.props.selectedDate}
                   hours={this.props.hours}
                   selectedTime={this.props.selectedTime}/>

            <div className="calendar-legend">
                <span className="calendar-legend__chosen">A sua marcação</span>
                <span className="calendar-legend__busy">Ocupado</span>
                <span className="calendar-legend__empty">Vasio</span>
            </div>
        </div>;
    },

    renderWeeks: function () {

        var weeks = [], done = false, date = this.props.month.clone().startOf("month").add("w"
            - 1).startOf('isoWeek'), monthIndex = date.month(), count = 0;
        while (!done) {
            weeks.push(<Week key={date.toString()} date={date.clone()} month={this.props.month}
                             selectDate={this.props.selectDate}
                             selectedDate={this.props.selectedDate}
                             schedule={this.props.schedule}/>);
            date.add(1, "w");
            done = count++ > 2 && monthIndex !== date.month();
            monthIndex = date.month();
        }

        return weeks;
    },

    renderMonthLabel: function () {
        return <span>{this.props.month.format("MMMM, YYYY")}</span>;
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
        console.log("This.props in Times", this.props);
        var selectTime = this.props.selectTime;
        var selectedTime = this.props.selectedTime;
        var hourNodes = this.props.hours.map(function (hour) {
            return (hour.busy ?
              <div key={hour.text} className='calendar-times__time'>
                <div className="status busy"></div>
                <div className="period">{hour.text}</div>
              </div> :
              <div key={hour.text}
                   className='calendar-times__time'
                   onClick={selectTime.bind(null, hour)}>
                <div className={selectedTime==hour.start? 'status chosen':'status'}></div>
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
        var days = [], date = this.props.date, month = this.props.month;

        for (var i = 0; i < 7; i++) {
            var day = {
                name: date.format("dd").substring(0, 1), number: date.date(),
                isPast: date.isBefore(new Date(), "day"),
                isCurrentMonth: date.month() === month.month(),
                isToday: date.isSame(new Date(), "day"), date: date
            };

            if (this.props.alwaysShowSelectedDate && this.props.schedule.length === 0) {
                days.push(<div key={day.date.toString()}
                               className="calendar-week__day busy">{day.number}</div>);
            }
            else if (day.date.isSame(this.props.selectedDate)) {
                days.push(<div key={day.date.toString()}
                               className={"calendar-week__day chosen" + (day.isToday ? " today" : "")}>{day.number}</div>);
            }
            else if

            (day.isCurrentMonth && day.isPast) {

                days.push(<div key={day.date.toString()}
                               className="calendar-week__day another-month">{day.number}</div>);
            }

            else if (day.isCurrentMonth && this.props.schedule.length < day.number) {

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
                               className={"calendar-week__day" + (day.date.isSame(this.props.selectedDate) ? " chosen" :"") + (day.isToday ? " today" : "") + (day.isCurrentMonth ? "" : " another-month")}
                               onClick={this.props.selectDate.bind(null, day)}>{day.number}</div>);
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
