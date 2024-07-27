import React from "react";
import { Helmet } from "react-helmet";
import { useCart } from "../cart/CartContext";
import "../../css/ServicePage.css";
import Tabs from "../sections/Tabs";

const ServicesPage = () => {
	const { addItemToCart } = useCart();
	const services = [
		{ id: 1, name: "Service 1", price: 29.99 },
		{ id: 2, name: "Service 2", price: 39.99 },
		{ id: 3, name: "Service 3", price: 49.99 },
		{ id: 4, name: "Service 4", price: 59.99 },
		{ id: 5, name: "Service 5", price: 69.99 },
		{ id: 6, name: "Service 6", price: 79.99 },
	];

	return (
		<div>
			<Helmet>
				<title>Services | Lani's Auto Detailing</title>
				<meta
					name="description"
					content="Explore our range of services to meet your needs."
				/>
			</Helmet>
			<div className="services-container">
				<h2 className="main-heading">Services</h2>
					<Tabs />
				<div className="services-list">
					{services.map((service) => (
						<div key={service.id} className="service-card">
							<h2>{service.name}</h2>
							<p>${service.price.toFixed(2)}</p>
							<button onClick={() => addItemToCart(service)}>
								Add to Cart
							</button>
						</div>
					))}
				</div>
			</div>
		</div>
	);
};

export default ServicesPage;
