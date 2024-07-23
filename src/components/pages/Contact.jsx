import React from "react";
import ContactPage from "../sections/Contact";
import { Helmet } from "react-helmet";

const Contact = () => {
  return (
    <div
      data-elementor-type="wp-post"
      data-elementor-id="268"
      className="elementor elementor-268"
      data-elementor-post-type="envato_tk_templates">
      <Helmet>
        <title>Contact Us | Lani's Auto Detailing</title>
        <meta name="description" content="Get in touch with us for more information about our auto detailing services or to schedule an appointment." />
      </Helmet>
      <div
        className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
        data-id="24ff5d5"
        data-element_type="container"
        data-settings='{"background_background":"classic","content_width":"boxed"}'
        data-core-v316-plus="true">
        <ContactPage />
      </div>
    </div>
  );
};

export default Contact;