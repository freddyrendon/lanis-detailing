import React, { useState, useEffect, useCallback } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import emailjs from 'emailjs-com';
import CarSelection from '../sections/CarSelection';
import '../../css/BookingForm.css';

const BookingDetailsForm = () => {
  const location = useLocation();
  const navigate = useNavigate(); 
  const bookingDetails = location.state?.bookingDetails;
  const [modalVisible, setModalVisible] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    street: '',
    zip: '',
    city: '',
    state: '',
    agreeTerms: false,
    smsReminder: false,
    package: [],
    date: '',
    time: '',
    subtotal: 0,
    total: 0,
    // payNow: 20,
    // payLater: 0,
    carYear: '',
    carMake: '',
    carModel: '',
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

    const isZipCodeServiced = (zipCode) => {
    const servicedZipCodes = [
        // Queens ZIP Codes
        "11001", "11004", "11005", "11101", "11102", "11103", "11104", "11105", "11106", 
        "11354", "11355", "11356", "11357", "11358", "11360", "11361", "11362", "11363", 
        "11364", "11365", "11366", "11367", "11368", "11369", "11370", "11371", "11372", 
        "11373", "11374", "11375", "11377", "11378", "11385", "11411", "11412", "11413", 
        "11414", "11415", "11416", "11417", "11418", "11419", "11420", "11421", "11422", 
        "11423", "11424", "11425", "11426", "11427", "11428", "11429", "11432", "11433", 
        "11434", "11435", "11436", "11691", "11692", "11693", "11694", "11695", "11697",

        // Brooklyn ZIP Codes
        "11201", "11203", "11204", "11205", "11206", "11207", "11208", "11209", "11210", 
        "11211", "11212", "11213", "11214", "11215", "11216", "11217", "11218", "11219", 
        "11220", "11221", "11222", "11223", "11224", "11225", "11226", "11228", "11229", 
        "11230", "11231", "11232", "11233", "11234", "11235", "11236", "11237", "11238", 
        "11239", "11249"
        ];
    return servicedZipCodes.includes(zipCode);
  };

  const sendEmail = (e) => {
    e.preventDefault();

    const templateParams = {
      name: formData.name,
      email: formData.email,
      phoneNumber: formData.phoneNumber,
      street: formData.street,
      zip: formData.zip,
      city: formData.city,
      state: formData.state,
      carYear: formData.carYear,
      carMake: formData.carMake,
      carModel: formData.carModel,
      package: formData.package.map(service => service.title).join(', '),
      date: formData.date,
      time: formData.time,
      subtotal: formData.subtotal,
      total: formData.total,
      // payNow: formData.payNow,
      // payLater: formData.payLater,
    };

    emailjs.send(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_EMAIL_ID, templateParams, import.meta.env.VITE_USER_ID)
      .then((result) => {
        console.log('Email successfully sent!', result.text);
        navigate('/booking-confirmation', { state: { bookingDetails: formData } }); 
      }, (error) => {
        console.error('Error sending email:', error.text);
      });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isZipCodeServiced(formData.zip)) {
      setModalVisible(true);
      return;
    }
    console.log('Form Data:', formData);
    sendEmail(e);
  };

   const closeModal = () => {
    setModalVisible(false);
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
          <label>State *</label>
          <input
            type="text"
            name="state"
            value={formData.state}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Zip Code *</label>
          <input
            type="text"
            name="zip"
            value={formData.zip}
            onChange={handleChange}
            required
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
          <label>I agree to the Terms & Conditions <a href="/terms-and-conditions">Terms of Service</a></label>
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
          {/* <p><strong>Pay Now:</strong> ${formData.payNow}</p>
          <p><strong>Pay Later:</strong> ${formData.payLater}</p> */}
        </div>
      </div>
            {/* Modal for Non-Serviced Zip Code */}
      {modalVisible && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h2>Service Area</h2>
            <p>Sorry, we do not service this area.</p>
            <button onClick={closeModal}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookingDetailsForm;
