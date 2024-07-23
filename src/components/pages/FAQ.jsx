import React from "react";
import FAQPage from "../sections/FAQ";
import { Helmet } from "react-helmet";

const FAQ = () => {
  return (
    <div
      data-elementor-type="wp-post"
      data-elementor-id="268"
      className="elementor elementor-268"
      data-elementor-post-type="envato_tk_templates">
      <Helmet>
        <title>FAQ | Lani's Auto Detailing</title>
        <meta name="description" content="Find answers to common questions about our auto detailing services." />
      </Helmet>
      <div
        className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
        data-id="24ff5d5"
        data-element_type="container"
        data-settings='{"background_background":"classic","content_width":"boxed"}'
        data-core-v316-plus="true">
        <FAQPage />
      </div>
    </div>
  );
};

export default FAQ;