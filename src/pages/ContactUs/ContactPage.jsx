import PageWrapper from "components/shared-components/PageWrapper";
import React from "react";
import { Helmet } from "react-helmet";
import "./ContactPage.css";
import BackgroundImageComponent from "components/shared-components/BackgroundImageComponent";

const ContactPage = () => {
	return (
		<BackgroundImageComponent
			imageUrl={"/images/service-01.jpg"}
			sectionTitle={"Contact Us"}>
			<PageWrapper wrapper={"column-section-container"}>
				<Helmet>
					<title>Contact Us | Lani's Auto Detailing</title>
					<meta
						name="description"
						content="Get in touch with us for more information about our auto detailing services or to schedule an appointment."
					/>
				</Helmet>

				<div className="contact-container">
					<div className="contact-left-wrapper">
						<div className="contact-left-header">
							<h2>Get In Touch</h2>
							<p>
								We'd love to hear from you!
								<br />
								<span>Here's how you can reach us...</span>
							</p>
						</div>
						<div className="contact-info">
							<div className="contact-us-icon-container">
								<div className="contact-us-icon">
									<i className="fa fa-phone" aria-hidden="true"></i>
								</div>
								<p className="contact-us-icon-label">Phone</p>
								<a href="tel:3474586459">(347) 458-6459</a>
							</div>

							<div className="contact-us-icon-container">
								<div className="contact-us-icon">
									<i className="fa fa-envelope" aria-hidden="true"></i>
								</div>
								<p className="contact-us-icon-label">Email</p>
								<a href="mailto:lanisdetailing@gmail.com">lanisdetailing@gmail.com</a>
							</div>


							<div className="contact-us-icon-container">
								<div className="contact-us-icon">
									<i className="fa fa-clock" aria-hidden="true"></i>
								</div>
								<p className="contact-us-icon-label">Business Hours</p>
								<div className="business-hours">
									<p>Monday – Saturday</p>
									<p>9:30AM – 7:30PM</p>
									<p>Sunday</p>
									<p>12:00PM – 5:00PM</p>
								</div>
							</div>
						</div>
					</div>
					<div className="contact-right-wrapper">
						<h2 className="contact-left-header">
							Ask Us About Our Car Detailing Services
						</h2>
						<form action="/send-message" method="post">
							<div className="form-group">
								<input type="text" id="name" name="name" required />
								<label htmlFor="name" placeholder="Name"></label>
							</div>

							<div className="form-group">
								<input type="email" id="email" name="email" required />
								<label htmlFor="email" placeholder="Email"></label>
							</div>
							<div className="form-group">
								<label htmlFor="message">Message:</label>
								<textarea
									id="message"
									name="message"
									placeholder="Your Message"
									rows="8"
									required></textarea>
							</div>
							<div className="contact-us-btn-container">
								<button className="checkout-button blue-button" type="submit">
									Send Message
								</button>
							</div>
						</form>
					</div>
				</div>
			</PageWrapper>
		</BackgroundImageComponent>
	);
};

export default ContactPage;
