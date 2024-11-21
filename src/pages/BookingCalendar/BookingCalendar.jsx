import React, { useState, useEffect } from "react";
import Calendar from "react-calendar";
import "./BookingCalendar.css";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "context/CartContext";
import RedirectToHome from "components/shared-components/RedirectToHome";
import { servicedZipCodes } from "data/util";
import { motion } from "framer-motion";
import ModalWrapper from "components/shared-components/ModalWrapper/ModalWrapper";

const BookingPage = () => {
	const [date, setDate] = useState(null);
	const [time, setTime] = useState("");
	const [zip, setZip] = useState("");
	const [serviceDetailsCollapsed, setServiceDetailsCollapsed] = useState(false);
	const [isZipValid, setIsZipValid] = useState(false);
	const [modalVisible, setModalVisible] = useState(false);

	const { cartItems } = useCart(); // Access cart items
	const navigate = useNavigate();

	useEffect(() => {
		const timer = setTimeout(() => {
			if (zip.length === 5 && !isZipCodeServiced(zip)) {
				setModalVisible(true);
				setIsZipValid(false);
			} else if (zip.length === 5 && isZipCodeServiced(zip)) {
				setIsZipValid(true);
			}
		}, 300); // waits 500ms after the last keystroke

		return () => clearTimeout(timer); // clears the timeout if user types again
	}, [zip]);

	const handleSubmit = (e) => {
		e.preventDefault();
		if (!isZipCodeServiced(zip)) {
			return;
		}
		const bookingDetails = {
			date: date ? date.toDateString() : "",
			time,
			zip,
			services: cartItems.map((item) => ({
				title: item.title,
				price: item.price,
			})),
		};
		navigate("/form", { state: { bookingDetails } });
	};

	const availableTimes = [
		"09:00 AM",
		"10:00 AM",
		"11:00 AM",
		"12:00 PM",
		"01:00 PM",
		"02:00 PM",
		"03:00 PM",
		"04:00 PM",
	];

	const today = new Date();
	const sixMonthsFromToday = new Date();
	sixMonthsFromToday.setMonth(today.getMonth() + 6);

	const isZipCodeServiced = (zipCode) => {
		return servicedZipCodes.includes(zipCode);
	};

	return (
		<div className="column-section-container">
			<h1 className="main-page-title"> Appointment Details</h1>
			<div className="section-wrapper center-section">
				<div className="calendar-container">
					<Calendar
						onChange={setDate}
						value={date}
						minDate={today}
						maxDate={sixMonthsFromToday}
						showNeighboringMonth={false}
						prevLabel={<i className="fa-solid fa-angle-left"></i>}
						nextLabel={<i className="fa-solid fa-angle-right"></i>}
						prev2Label={null}
						next2Label={null}
						tileDisabled={({ date, view }) =>
							view === "month" &&
							(date < today || date.getFullYear() !== today.getFullYear())
						}
					/>
					{date && (
						<div className="time-selection-container">
							<div className="time-selection-header">
								<h2>Select a Time</h2>
								<p>{date.toDateString()}</p>
							</div>

							<div className="time-selection">
								{availableTimes.map((timeSlot) => (
									<button
										key={timeSlot}
										className={`time-button ${
											time === timeSlot ? "selected" : ""
										}`}
										onClick={() => setTime(timeSlot)}>
										{timeSlot}
									</button>
								))}
							</div>
						</div>
					)}
				</div>

				<div className="service-details">
					<h2
						onClick={() =>
							setServiceDetailsCollapsed(!serviceDetailsCollapsed)
						}>
						Service Details{" "}
						{serviceDetailsCollapsed ? (
							<i className="fa-solid fa-angle-up"></i>
						) : (
							<i className="fa-solid fa-angle-down"></i>
						)}
					</h2>

					{!serviceDetailsCollapsed && (
						<div className="service-details-container">
							<div className="service-detail-item">
								<span className="service-label">Date: </span>
								<span>{date ? date.toDateString() : "Select a date"}</span>
							</div>
							<div className="service-detail-item">
								<span className="service-label">Time: </span>
								<span>{time}</span>
							</div>

							<div className="service-detail-item">
								<p className="service-label">Services:</p>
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
							</div>
						</div>
					)}

					<div className="service-details-container">
						{/* <label
								htmlFor="preference"
								className="preference-label"
								onClick={() => setPreferenceCollapsed(!preferenceCollapsed)}>
								Preferences{" "}
								{preferenceCollapsed ? (
									<i className="fa-solid fa-angle-up"></i>
								) : (
									<i className="fa-solid fa-angle-down"></i>
								)}
							</label> */}
						<label htmlFor="preference" className="preference-label">
							Enter Zip Code{" "}
						</label>

						<div className="preference-container service-detail-item">
							{/* <select
										id="preference"
										value={preference}
										onChange={(e) => setPreference(e.target.value)}>
										<option value="">Select a Preference</option>
										<option value="carType1">Car Type 1</option>
										<option value="carType2">Car Type 2</option>
										<option value="carType3">Car Type 3</option>
									</select> */}
							<input
								type="text"
								name="zip"
								value={zip}
								onChange={(e) => setZip(e.target.value)}
								required
							/>
						</div>

						{date && time && isZipCodeServiced(zip) && (
							<button className="next-button" onClick={handleSubmit}>
								Next
								<i className="fa-solid fa-arrow-right-long"></i>
							</button>
						)}
					</div>
				</div>
			</div>
			<ModalWrapper
				isOpen={modalVisible}
				onCloseClick={() => setModalVisible(false)}>
				<motion.div
					className="modal-content"
					initial={{ x: "-100%" }}
					animate={{ x: 0 }}
					transition={{ duration: 0.5 }}>
					<h2>We're sorry</h2>
					<p>
						{" "}
						This zip code is outside our service area.
						<p>
							Please enter a valid zip code within our service regions or return
							to our Home Page.
						</p>
					</p>
					<button className="blue-button">
						<Link to="/">Return to Home</Link>
					</button>
				</motion.div>
			</ModalWrapper>
		</div>
		// 	<RedirectToHome>

		// </RedirectToHome>
	);
};

export default BookingPage;
