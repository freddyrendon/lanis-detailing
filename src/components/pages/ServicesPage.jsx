import React from "react";
import { Helmet } from "react-helmet";
import { useCart } from "../cart/CartContext";
import "../../css/ServicePage.css";

const ServicesPage = () => {
  const { cartItems, addItemToCart, removeItemFromCart } = useCart();
  const Services = [
    { id: 1, name: "Service 1", price: 29.99 },
    { id: 2, name: "Service 2", price: 39.99 },
    { id: 3, name: "Service 3", price: 49.99 },
    { id: 4, name: "Service 4", price: 59.99 },
    { id: 5, name: "Service 5", price: 69.99 },
    { id: 6, name: "Service 6", price: 79.99 },
  ];

  return (
    <div
      data-elementor-type="wp-post"
      data-elementor-id="268"
      className="elementor elementor-268"
      data-elementor-post-type="envato_tk_templates">
      <Helmet>
        <title>Services | Lani's Auto Detailing</title>
        <meta
          name="description"
          content="Explore our range of services to meet your needs."
        />
      </Helmet>
      <div
        className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
        data-id="24ff5d5"
        data-element_type="container"
        data-settings='{"background_background":"classic","content_width":"boxed"}'
        data-core-v316-plus="true">
        <div>



          {/* temp services to test cart! Everything works! */}
          <div className="Services-container">
            <h1>Services</h1>
            <div className="Services-list">
              {Services.map((Service) => (
                <div key={Service.id} className="Service-card">
                  <h2>{Service.name}</h2>
                  <p>${Service.price.toFixed(2)}</p>
                  <button onClick={() => addItemToCart(Service)}>
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* This is the end of the div*/}



        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
