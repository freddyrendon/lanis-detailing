import React, { useEffect }from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useCart } from "context/CartContext"
import "./BookingConfirmation.css";
import RedirectToHome from "components/shared-components/RedirectToHome";
import PageWrapper from "components/shared-components/PageWrapper";

const BookingConfirmationPage = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const bookingDetails = location.state?.bookingDetails;
	const { removeAllItemsFromCart } = useCart(); // Destructure removeAllItemsFromCart

	// const handleHomeRedirect = () => {
	// 	; // Redirect to home page
	// };
	useEffect(() => {
		removeAllItemsFromCart(); // Clear the cart items
	}, [removeAllItemsFromCart]);

	if (!bookingDetails) {
		return <p>No booking details found.</p>;
	}

	return (
		// <RedirectToHome>
		<PageWrapper wrapper={"column-section-container"}>
			<h1 className="main-page-title">Booking Confirmed</h1>

			<div className="confirmation-header">
				<p>Thanks for your booking, {bookingDetails.name}!</p>
				<p className="label">
					We sent a confirmation email to <span>{bookingDetails.email}</span>
				</p>
				<span className="label"></span>{" "}
			</div>

			<div className="confirmation-details">
				<div className="confirmation-item">
					<p className="label">
						You purchased the{" "}
						<span>
							{bookingDetails.package.map((pkg) => pkg.title).join(", ")}
						</span>
					</p>

					<p className="label">
						for your{" "}
						<span>
							{bookingDetails.carYear} {bookingDetails.carMake}{" "}
							{bookingDetails.carModel}
						</span>
					</p>
				</div>
				<div className="confirmation-item">
					<p className="label">
						Your appointed is confirmed with us on
						<span className="label"> {bookingDetails.date}</span> at{" "}
						<span className="label">{bookingDetails.time}</span>
					</p>
				</div>
				<div className="confirmation-item">
					<p className="detail-item">We'll see you at:</p>
					<p>{bookingDetails.street}</p>
					<p className="detail-item">
						{bookingDetails.city},{bookingDetails.state} {bookingDetails.zip}
					</p>
				</div>

				<div className="confirmation-item">
					{" "}
					<p className="label">
						Your purchase total is <span>${bookingDetails.total}</span>
					</p>
				</div>
				<div className="confirmation-item">
					<p className="label">
						<span>Our Cancellation Policy</span>
					</p>
					<p>
						Cancellations made 24 hours or more before the appointment are free
						of charge.
					</p>
					<p className="label">
						Cancellations within 24 hours may incur a <span>$100 fee</span>.
					</p>
					<p>
						Request rescheduling at least 24 hours before your appointment to
						avoid cancellation fees.
					</p>
				</div>
			</div>
			<button className="blue-button" onClick={() => navigate("/")}>
				Go to Home Page
			</button>
		</PageWrapper>
		// </RedirectToHome>
	);
};

export default BookingConfirmationPage;
