import React from "react";
import "./T&C.css";
import PageWrapper from "components/shared-components/PageWrapper";
const TermsAndConditions = () => {
	return (
		<PageWrapper>
			<h1 className="main-page-title">Terms and Conditions</h1>
			<div>
				<section className="terms-section">
					<h2>1. Service Overview</h2>
					<p>
						At Lani's Auto Detailing, we are dedicated to providing exceptional
						car detailing services. Our offerings include:
					</p>
					<ul>
						<li>Exterior and interior cleaning</li>
						<li>Polishing and waxing</li>
						<li>Specialized treatments and more</li>
					</ul>
					<p>
						Details about each service, pricing, and booking information will be
						provided during the scheduling process.
					</p>
				</section>

				<section className="terms-section">
					<h2>2. Appointment Scheduling</h2>
					<ul>
						<li>
							<strong>Booking:</strong> To schedule a service, please provide
							accurate contact and vehicle details.
						</li>
						<li>
							<strong>Confirmation:</strong> Appointments are subject to
							availability and will be confirmed via email or phone.
						</li>
						<li>
							<strong>Timeliness:</strong> Arrive at your scheduled time or
							notify us at least 24 hours in advance if rescheduling or
							canceling.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>3. Cancellation and Rescheduling</h2>
					<ul>
						<li>
							<strong>Cancellation:</strong> Cancellations made 24 hours or more
							before the appointment are free of charge.
						</li>
						<li>
							<strong>Late Cancellation:</strong> Cancellations within 24 hours
							may incur a $100 fee.
						</li>
						<li>
							<strong>Rescheduling:</strong> Request rescheduling at least 24
							hours before your appointment to avoid cancellation fees.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>4. Payment Information</h2>
					<ul>
						<li>
							<strong>Due Date:</strong> Payment is due upon completion of the
							service.
						</li>
						<li>
							<strong>Methods:</strong> We accept [accepted payment methods].
							Detailed payment instructions will be provided during booking.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>5. Customer Responsibilities</h2>
					<ul>
						<li>
							<strong>Access:</strong> Ensure your vehicle is accessible at the
							scheduled time.
						</li>
						<li>
							<strong>Personal Items:</strong> Remove all personal belongings
							and valuables from your vehicle.
						</li>
						<li>
							<strong>Instructions:</strong> Provide any special instructions or
							details about your vehicle before the service begins.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>6. Quality Assurance</h2>
					<p>
						We strive for high-quality service. If dissatisfied, contact us
						within [X hours/days] to resolve any issues.
					</p>
				</section>

				<section className="terms-section">
					<h2>7. Liability</h2>
					<ul>
						<li>
							<strong>Pre-existing Damage:</strong> We are not responsible for
							any existing damage to your vehicle.
						</li>
						<li>
							<strong>Personal Belongings:</strong> We are not liable for loss
							or damage to items left in the vehicle.
						</li>
						<li>
							<strong>Disclosures:</strong> We are not responsible for damages
							caused by undisclosed vehicle issues or incorrect information.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>8. Environmental and Safety Practices</h2>
					<ul>
						<li>
							<strong>Eco-friendly Products:</strong> We use environmentally
							safe cleaning products.
						</li>
						<li>
							<strong>Safety:</strong> Please keep children and pets away from
							the service area during the detailing process.
						</li>
					</ul>
				</section>

				<section className="terms-section">
					<h2>9. Changes to Terms</h2>
					<p>
						These terms may be revised periodically. The most recent version
						will be available on our website.
					</p>
				</section>

				<section className="terms-section">
					<h2>10. Contact Us</h2>
					<p>
						For questions or concerns about our services or these terms, contact
						us at [contact details].
					</p>
				</section>
			</div>

			<footer>
				<p>
					By using our services, you acknowledge that you have read, understood,
					and agree to these Terms and Conditions. Thank you for choosing Lani's
					Auto Detailing!
				</p>
			</footer>
		</PageWrapper>
	);
};

export default TermsAndConditions;
