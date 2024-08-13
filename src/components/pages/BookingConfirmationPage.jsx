import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../../css/BookingConfirmation.css'; // Create a CSS file for styling

const BookingConfirmationPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const bookingDetails = location.state?.bookingDetails;

  const handleHomeRedirect = () => {
    navigate('/'); // Redirect to home page
  };

  if (!bookingDetails) {
    return <p>No booking details found.</p>;
  }

  return (
    <div className="booking-confirmation">
      <h1>Booking Confirmed</h1>
      <h2>Booking Details</h2>
      <p><strong>Name:</strong> {bookingDetails.name}</p>
      <p><strong>Email:</strong> {bookingDetails.email}</p>
      <p><strong>Phone Number:</strong> {bookingDetails.phoneNumber}</p>
      <p><strong>Street:</strong> {bookingDetails.street}</p>
      <p><strong>City:</strong> {bookingDetails.city}</p>
      <p><strong>State:</strong> {bookingDetails.state}</p>
      <p><strong>Zip Code:</strong> {bookingDetails.zip}</p>
      <p><strong>Car:</strong> {bookingDetails.carYear} {bookingDetails.carMake} {bookingDetails.carModel}</p>
      <p><strong>Package:</strong> {bookingDetails.package.map(pkg => pkg.title).join(', ')}</p>
      <p><strong>Date:</strong> {bookingDetails.date}</p>
      <p><strong>Time:</strong> {bookingDetails.time}</p>
      {/* <p><strong>Subtotal:</strong> ${bookingDetails.subtotal}</p> */}
      <p><strong>Total:</strong> ${bookingDetails.total}</p>
      {/* <p><strong>Pay Now:</strong> ${bookingDetails.payNow}</p>
      <p><strong>Pay Later:</strong> ${bookingDetails.payLater}</p> */}
      <button onClick={handleHomeRedirect}>Go to Home Page</button>
    </div>
  );
};

export default BookingConfirmationPage;