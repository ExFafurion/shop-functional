import React, { useState } from 'react';

function Calendar() {
  const [date, setDate] = useState(new Date());
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Сдвиг, чтобы неделя начиналась с понедельника
  const startOffset = firstDay === 0 ? 6 : firstDay - 1;

  const daysArray = [];
  for (let i = 0; i < startOffset; i++) daysArray.push(null);
  for (let i = 1; i <= daysInMonth; i++) daysArray.push(i);

  const prevMonth = () => setDate(new Date(year, month - 1));
  const nextMonth = () => setDate(new Date(year, month + 1));

  return (
    <section className="calendar">
      <div className="calendar-header">
        <button onClick={prevMonth}>&lt;</button>
        <span>{date.toLocaleDateString('ru', { month: 'long', year: 'numeric' })}</span>
        <button onClick={nextMonth}>&gt;</button>
      </div>
      <div className="calendar-weekdays">
        {['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map(d => (
          <div key={d} className="weekday">{d}</div>
        ))}
      </div>
      <div className="calendar-days">
        {daysArray.map((day, i) => (
          <div key={i} className={day ? 'day' : 'day empty'}>
            {day}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Calendar;