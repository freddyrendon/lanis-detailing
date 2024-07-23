import React from "react";
import { Helmet } from "react-helmet";
import Topbar from "../sections/Topbar";
import AboutUs from "../sections/AboutUs";
import Services from "../sections/Services";
import Pricing from "../sections/Pricing";
import StandOut from "../sections/StandOut";

const Home = () => {
  return (
    <div
      data-elementor-type="wp-post"
      data-elementor-id="268"
      className="elementor elementor-268"
      data-elementor-post-type="envato_tk_templates">
      <Helmet>
        <title>Lani's Auto Detailing</title>
        <meta name="description" content="Welcome to the home page of our website. Discover more about us and our services." />
        <meta name="keywords" content="home, services, about us, pricing, stand out" />
      </Helmet>
      <div
        className="elementor-element elementor-element-24ff5d5 e-flex e-con-boxed e-con e-parent"
        data-id="24ff5d5"
        data-element_type="container"
        data-settings='{"background_background":"classic","content_width":"boxed"}'
        data-core-v316-plus="true">
        <Topbar />
        <AboutUs />
        <Services />
        <Pricing />
        <StandOut />
      </div>
    </div>
  );
};

export default Home;
