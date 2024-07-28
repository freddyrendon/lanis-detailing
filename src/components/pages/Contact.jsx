import React from "react";
import { Helmet } from "react-helmet";
import "../../css/ContactPage.css";

const Contact = () => {
	return (
		<div>
			<Helmet>
				<title>Contact Us | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Get in touch with us for more information about our auto detailing services or to schedule an appointment."
				/>
			</Helmet>
			<div className="page-container elementor-align-center">
				<h2 className="main-page-title">Contact Us</h2>
				<div className="container">
					<div className="left-container elementor-align-center">
						<h1 className="left-title">Get In Touch</h1>
						<p>Contact during business hours to schedule at</p>
						<div className="contact-info">
							<div className="phone">
								<i className="fa fa-phone" aria-hidden="true"></i>
								<p>718555555</p>
							</div>
							<p>
								<a href="tel:718555555">Call Us</a>
							</p>
							<div className="email">
								<i className="fa fa-envelope" aria-hidden="true"></i>
								<p>test123@aa.io</p>
							</div>
							<p>
								<a href="mailto:test123@aa.io">Send Email</a>
							</p>
						</div>
						<div className="business-hours elementor-align-center">
							<h2 className="business-hours-title">Business Hours</h2>
							<p>Monday – Saturday 9:30AM – 7:30PM</p>
							<p>Sunday 12:00PM – 5:00PM</p>
						</div>
					</div>
					<div className="right-container">
						<div className="form-box">
							<h3 className="form-title elementor-align-center">
								Ask Us About Our Car Detailing Services
							</h3>
							<form action="/send-message" method="post">
								<label htmlFor="name">Name:</label>
								<input
									type="text"
									id="name"
									name="name"
									placeholder="Your Name"
									required
								/>
								<label htmlFor="email">Email:</label>
								<input
									type="email"
									id="email"
									name="email"
									placeholder="Your Email Address"
									required
								/>
								<label htmlFor="message">Message:</label>
								<textarea
									id="message"
									name="message"
									placeholder="Your Message"
									rows="4"
									required></textarea>
								<button className="message-button" type="submit">
									Send Message
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default Contact;
