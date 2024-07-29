import React, { useState, useEffect, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import CarSelection from '../sections/CarSelection';
import '../../css/BookingForm.css';

const BookingDetailsForm = () => {
  const location = useLocation();
  const bookingDetails = location.state?.bookingDetails;

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    street: '',
    apt: '',
    city: '',
    state: '',
    agreeTerms: false,
    smsReminder: false,
    package: [],
    date: '',
    time: '',
    subtotal: 0,
    total: 0,
    payNow: 20,
    payLater: 0,
  });

  useEffect(() => {
    if (bookingDetails) {
      const services = bookingDetails.services || [];
      const subtotal = services.reduce((acc, item) => acc + item.price, 0);
      const total = subtotal;

      setFormData((prevFormData) => ({
        ...prevFormData,
        package: services,
        date: bookingDetails.date || '',
        time: bookingDetails.time || '',
        subtotal: subtotal.toFixed(2),
        total: total.toFixed(2),
        payLater: (total - prevFormData.payNow).toFixed(2),
      }));
    }
  }, [bookingDetails]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleCarChange = useCallback((carDetails) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      carYear: carDetails.year,
      carMake: carDetails.make,
      carModel: carDetails.model,
    }));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form Data:', formData);
    // Add form submission logic here
  };

  return (
    <div className="booking-details-form">
      <form onSubmit={handleSubmit}>
        <h2>Client Details</h2>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            autoComplete="name"
          />
        </div>
        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            autoComplete="email"
          />
        </div>
        <div className="form-group">
          <label>Phone Number *</label>
          <input
            type="text"
            name="phoneNumber"
            value={formData.phoneNumber}
            onChange={handleChange}
            required
            autoComplete="tel"
          />
        </div>
        <div className="form-group">
          <input
            type="checkbox"
            name="smsReminder"
            checked={formData.smsReminder}
            onChange={handleChange}
          />
          <label>I want to receive an SMS reminder 24 hours before this session starts</label>
        </div>
        <div className="form-group">
          <label>Street *</label>
          <input
            type="text"
            name="street"
            value={formData.street}
            onChange={handleChange}
            required
            autoComplete="address-line1"
          />
        </div>
        <div className="form-group">
          <label>Apt. / Floor No.</label>
          <input
            type="text"
            name="apt"
            value={formData.apt}
            onChange={handleChange}
            autoComplete="address-line2"
          />
        </div>
        <div className="form-group">
          <label>City *</label>
          <input
            type="text"
            name="city"
            value={formData.city}
            onChange={handleChange}
            required
            autoComplete="address-level2"
          />
        </div>
        <div className="form-group">
          <label>State</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            autoComplete="address-level1"
          />
        </div>
        <div className="form-group">
          <label>What car will you be detailing? *</label>
          <CarSelection onChange={handleCarChange} />
        </div>

        <div className="form-group">
          <input
            type="checkbox"
            name="agreeTerms"
            checked={formData.agreeTerms}
            onChange={handleChange}
            required
          />
          <label>I agree to the Terms & Conditions <a href="#">Terms of Service</a></label>
        </div>
        <button type="submit">Book Now</button>
      </form>
      <div className="booking-summary">
        <h2>Booking Details</h2>
        <div>
          <p><strong>Package:</strong></p>
          <ul>
            {formData.package.map((service, idx) => (
              <li key={idx}>
                {service.title}
              </li>
            ))}
          </ul>
          <p><strong>Date:</strong> {formData.date}</p>
          <p><strong>Time:</strong> {formData.time}</p>
        </div>
        <h2>Payment Details</h2>
        <div>
          <p><strong>Subtotal:</strong></p>
          <ul>
            {formData.package.map((service, idx) => (
              <li key={idx}>
                1 × ${service.price.toFixed(2)} {service.title}
              </li>
            ))}
          </ul>
          <p><strong>Total:</strong> ${formData.total}</p>
          <p><strong>Pay Now:</strong> ${formData.payNow}</p>
          <p><strong>Pay Later:</strong> ${formData.payLater}</p>
        </div>
      </div>
    </div>
  );
};

export default BookingDetailsForm;