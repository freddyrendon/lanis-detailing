import React, { useState, useEffect, useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import emailjs from "emailjs-com";
import CarSelection from "./CarSelection";
import "./BookingForm.css";

import RedirectToHome from "components/shared-components/RedirectToHome";

import PageWrapper from "components/shared-components/PageWrapper";
import cities from "cities";
import { servicedZipCodes } from "data/util";

const BookingDetailsForm = () => {
	const location = useLocation();
	const navigate = useNavigate();
	const bookingDetails = location.state?.bookingDetails;

	const [formData, setFormData] = useState({
		name: "",
		email: "",
		phoneNumber: "",
		street: "",
		zip: "",
		city: "",
		state: "NY",
		agreeTerms: false,
		smsReminder: false,
		package: [],
		date: "",
		time: "",
		subtotal: 0,
		total: 0,
		// payNow: 20,
		// payLater: 0,
		carYear: "",
		carMake: "",
		carModel: "",
	});

	useEffect(() => {
		if (bookingDetails) {
			const services = bookingDetails.services || [];
			const subtotal = services.reduce((acc, item) => acc + item.price, 0);
			const total = subtotal;

			setFormData((prevFormData) => ({
				...prevFormData,
				package: services,
				date: bookingDetails.date || "",
				time: bookingDetails.time || "",
				zip: bookingDetails.zip || "",
				city: cities.zip_lookup(bookingDetails.zip)?.city,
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
			[name]: type === "checkbox" ? checked : value,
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

	const cityList = servicedZipCodes
		.map((zip) => cities.zip_lookup(zip)?.city) // Map each ZIP to its city
		.filter(Boolean); // Remove any undefined values

	// Remove duplicates to get unique city names
	const uniqueCities = [...new Set(cityList)];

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
			package: formData.package.map((service) => service.title).join(", "),
			date: formData.date,
			time: formData.time,
			subtotal: formData.subtotal,
			total: formData.total,
			// payNow: formData.payNow,
			// payLater: formData.payLater,
		};

		emailjs
			.send(
				import.meta.env.VITE_SERVICE_ID,
				import.meta.env.VITE_EMAIL_ID,
				templateParams,
				import.meta.env.VITE_USER_ID
			)
			.then(
				(result) => {
					console.log("Email successfully sent!", result.text);
					navigate("/booking-confirmation", {
						state: { bookingDetails: formData },
					});
				},
				(error) => {
					console.error("Error sending email:", error.text);
				}
			);
	};

	const handleSubmit = (e) => {
		e.preventDefault();
		// if (!isZipCodeServiced(formData.zip)) {
		// 	setModalVisible(true);
		// 	return;
		// }
		console.log("Form Data:", formData);
		sendEmail(e);
	};
	console.log(formData.city);

	return (
		// <RedirectToHome>
		<PageWrapper wrapper={""} container={""}>
			<form className="booking-form" onSubmit={handleSubmit}>
				<div className="booking-form-top-container">
					<div className="booking-form-left">
						{" "}
						<h2 className="booking-details-title">Client Details</h2>
						<div className="two-column">
							<div className="form-group">
								<input
									type="text"
									name="name"
									value={formData.name}
									onChange={handleChange}
									required
									autoComplete="name"
								/>
								<label placeholder="Name"></label>
							</div>

							<div className="form-group">
								<input
									type="email"
									name="email"
									value={formData.email}
									onChange={handleChange}
									required
									autoComplete="email"
								/>
								<label placeholder="Email"></label>
							</div>
						</div>
						<div className="two-column">
							<div className="form-group">
								<input
									type="text"
									name="phoneNumber"
									value={formData.phoneNumber}
									onChange={handleChange}
									required
									autoComplete="tel"
									//
								/>
								<label placeholder="Phone Number"></label>
							</div>
							<div className="form-group">
								<input
									type="text"
									name="street"
									value={formData.street}
									onChange={handleChange}
									required
									autoComplete="address-line1"
								/>
								<label placeholder="Street Address"></label>
							</div>
						</div>
						<div className="two-column">
							<div className="form-group">
								{/* <input
								type="text"
								name="city"
								value={formData.city}
								onChange={handleChange}
								required
								autoComplete="address-level2"
							/> */}
								<label placeholder="City">City</label>

								<select>
									<option value="">{formData.city}</option>
									{uniqueCities.map((city, index) => (
										<option
											key={index}
											name="city"
											value={formData.city}
											onChange={handleChange}
											required
											autoComplete="address-level2">
											{city}
										</option>
									))}
								</select>
							</div>
							{/* <div className="form-group">
							<input
								type="text"
								name="state"
								value={formData.state}
								onChange={handleChange}
								required
							/>
							<label placeholder="State"></label>
						</div> */}
							<div className="form-group state">
								<label placeholder="State">State</label>
								<input
									type="text"
									name="state"
									value={formData.state}
									onChange={handleChange}
									required
									disabled
								/>
							</div>
						</div>
						<div className="two-column">
							<div className="form-group zip">
								<input
									type="text"
									name="zip"
									value={formData.zip}
									onChange={handleChange}
									required
								/>
								<label placeholder="Zip Code"></label>
							</div>
						</div>
					</div>

					<div className="booking-form-left">
						<div className="form-group">
							<h2 className="booking-details-title">Car Details</h2>
							<CarSelection onChange={handleCarChange} />
						</div>
						<div className="terms-box">
							<input
								type="checkbox"
								name="agreeTerms"
								checked={formData.agreeTerms}
								onChange={handleChange}
								required
							/>
							<label>
								I agree to the Terms & Conditions{" "}
								<a href="/terms-and-conditions">Terms of Service</a>
							</label>
						</div>
					</div>
				</div>

				<div className="booking-summary">
					<div>
						<h2 className="booking-details-title">Booking Details</h2>
						<div>
							<div className="detail-column">
								<p className="form-group">Package:</p>
								<ul className="form-group">
									{formData.package.map((service, idx) => (
										<li key={idx}>{service.title}</li>
									))}
								</ul>{" "}
							</div>

							<div className="detail-column">
								<p className="form-group">Date:</p>
								<span className="form-group">{formData.date}</span>
							</div>
							<div className="detail-column">
								<p className="form-group">Time:</p>
								<span className="form-group">{formData.time}</span>
							</div>
							{/* <div className="detail-column">
							<p className="form-group">Subtotal:</p>
							<ul className="form-group">
								{formData.package.map((service, idx) => (
									<li key={idx}>
										1 × ${service.price.toFixed(2)} {service.title}
									</li>
								))}
							</ul>
						</div> */}

							<div className="detail-column">
								<p className="form-group">Total:</p>
								<span className="form-group">${formData.total}</span>
							</div>
						</div>
					</div>

					<div>
						<h2 className="booking-details-title">Payment Details</h2>
						<div className="booking-details-right">customer payment info</div>
						<button className="checkout-button" type="submit">
							Confirm Booking
						</button>
						{/* <p><strong>Pay Now:</strong> ${formData.payNow}</p>
		      <p><strong>Pay Later:</strong> ${formData.payLater}</p> */}
					</div>
				</div>
			</form>
		</PageWrapper>
		// </RedirectToHome>
	);
};

export default BookingDetailsForm;
