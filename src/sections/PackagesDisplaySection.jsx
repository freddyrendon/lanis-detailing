import React from "react";
import withIntersectionObserver from "hooks/withIntersectionObserver";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";
import "./PackagesDisplaySection.css";
import { supreme, elite, prime } from "data/util";
import { useCart } from "context/CartContext.jsx";
import ItemButton from "components/shared-components/ItemButton";

const PackagesDisplaySection = () => {
	const { addItemToCart } = useCart();
	return (
		<div className="pricing-section-cards section-wrapper">
			<div className="supreme-card animated fadeInLeft">
				<div className="supreme-icon-container">
					<img loading="lazy" decoding="async" src={supreme.icon} alt="" />
				</div>

				<div className="supreme-content-wrapper">
					<div>
						<div className="supreme-header">
							<h2 className="supreme-title">{supreme.title}</h2>
							<p>{supreme.text}</p>
						</div>

						<ul className="supreme-checklist">
							{supreme.services.map((item, idx) => {
								const boldClass = item.includes("Bundle")
									? "bold-list-item"
									: "";

								return (
									<li key={idx} className={`supreme-list-item ${boldClass}`}>
										<span className={`checklist-icon ${boldClass}`}>
											<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
										</span>

										<span className="supreme-list-text">{item}</span>
									</li>
								);
							})}
						</ul>

						<div className="package-footer">
							<h2 className="supreme-price">${supreme.price}</h2>
							<div className="">
								<ItemButton
									item={supreme}
									regClass={"supreme-button"}
									inCartClass={"inCart-supreme-button"}
								/>

							</div>
						</div>
					</div>
				</div>
			</div>

			<div className="elite-prime-container">
				<div className="elite-card animated fadeInRight">
					<div className="elite-top-section">
						<div className="elite-icon-container">
							<img loading="lazy" decoding="async" src={elite.icon} alt="" />
						</div>

						<div className="elite-header">
							<h2 className="elite-title">{elite.title}</h2>
							<p>{elite.text}</p>
						</div>
					</div>

					<ul className="elite-checklist">
						{elite.services.map((item, idx) => {
							const boldClass = item.includes("Bundle") ? "bold-list-item" : "";

							return (
								<li key={idx} className={`elite-list-item ${boldClass}`}>
									<span className={`checklist-icon ${boldClass}`}>
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>

									<span className="elite-list-text">{item}</span>
								</li>
							);
						})}
					</ul>

					<div className="package-footer">
						<h2 className="elite-price">${elite.price}</h2>
						<div className="">

							<ItemButton
								item={elite}
								regClass={"blue-button"}
								inCartClass={"inCart-blue-button"}
							/>
						</div>
					</div>
				</div>

				<div className="prime-card animated fadeInRight">
					<div className="prime-header">
						<h2 className="elite-title">{prime.title}</h2>
					</div>

					<ul className="elite-checklist">
						{prime.services.map((item, idx) => {
							return (
								<li key={idx} className="elite-list-item ">
									<span className="checklist-icon">
										<FontAwesomeIcon icon={faCheck} aria-hidden="true" />
									</span>

									<span className="elite-list-text">{item}</span>
								</li>
							);
						})}
					</ul>

					<div className="package-footer">
						<h2 className="elite-price">${prime.price}</h2>
						<div className="">

							<ItemButton
								item={prime}
								regClass={"blue-button"}
								inCartClass={"inCart-blue-button"}
							/>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
};

export default withIntersectionObserver(PackagesDisplaySection);
