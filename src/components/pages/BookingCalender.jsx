import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import "../../css/BookingCalender.css";
import { useNavigate } from 'react-router-dom';
import { useCart } from "../cart/CartContext";

const BookingPage = () => {
  const [date, setDate] = useState(null);
  const [time, setTime] = useState('');
  const [serviceDetailsCollapsed, setServiceDetailsCollapsed] = useState(false);
  const [preference, setPreference] = useState('');
  const [preferenceCollapsed, setPreferenceCollapsed] = useState(false);

  const { cartItems } = useCart(); // Access cart items
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const bookingDetails = {
      date: date ? date.toDateString() : '',
      time,
      services: cartItems.map(item => ({
        title: item.title,
        price: item.price
      })),
      preference
    };
    navigate('/form', { state: { bookingDetails } });
  };

  const availableTimes = [
    '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
    '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const today = new Date();
  const sixMonthsFromToday = new Date();
  sixMonthsFromToday.setMonth(today.getMonth() + 6);

  return (
    <div className="booking-page">
      <h1>Book an Appointment</h1>
      <div>
        <div className="calendar-container">
          <Calendar
            onChange={setDate}
            value={date}
            minDate={today}
            maxDate={sixMonthsFromToday}
            showNeighboringMonth={false}
            prevLabel="‹"
            nextLabel="›"
            prev2Label={null}
            next2Label={null}
            tileDisabled={({ date, view }) => view === 'month' && (date < today || date.getFullYear() !== today.getFullYear())}
          />
        </div>
        {date && (
          <div className="time-selection-container">
            <h2>Select a Time</h2>
            <p>{date.toDateString()}</p>
            <div className="time-selection">
              {availableTimes.map((timeSlot) => (
                <button
                  key={timeSlot}
                  className={`time-button ${time === timeSlot ? 'selected' : ''}`}
                  onClick={() => setTime(timeSlot)}
                >
                  {timeSlot}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className="service-details">
          <h2 onClick={() => setServiceDetailsCollapsed(!serviceDetailsCollapsed)}>
            Service Details {serviceDetailsCollapsed ? '▲' : '▼'}
          </h2>
          {!serviceDetailsCollapsed && (
            <>
              <p>Date: {date ? date.toDateString() : 'Select a date'}</p>
              <p>Time: {time}</p>
              <p>Services:</p>
              <ul>
                {cartItems.length > 0 ? (
                  cartItems.map((item, idx) => (
                    <li key={idx}>
                      {item.title} - ${item.price.toFixed(2)}
                    </li>
                  ))
                ) : (
                  <li>No service selected</li>
                )}
              </ul>
            </>
          )}
          <div className="separator"></div>
          <h2 onClick={() => setPreferenceCollapsed(!preferenceCollapsed)}>
            Preferences {preferenceCollapsed ? '▲' : '▼'}
          </h2>
          {!preferenceCollapsed && (
            <div className="preference-container">
              <label htmlFor="preference">Preferences</label>
              <select
                id="preference"
                value={preference}
                onChange={(e) => setPreference(e.target.value)}
              >
                <option value="">Select a preference</option>
                <option value="carType1">Car Type 1</option>
                <option value="carType2">Car Type 2</option>
                <option value="carType3">Car Type 3</option>
              </select>
            </div>
          )}
          <button className="next-button" onClick={handleSubmit} disabled={cartItems.length === 0}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingPage;