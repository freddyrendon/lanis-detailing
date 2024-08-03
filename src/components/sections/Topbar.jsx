import React from "react";
import withIntersectionObserver from "/src/hooks/withIntersectionObserver";
import { Link } from "react-router-dom";
import WeatherWidget from "./WeatherWidget";
import "/src/css/topbar.css";

const Topbar = () => {
  const topbarStyle = {
    backgroundImage: 'url("/images/Hero-BG.png")',
    backgroundPosition: "top center",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
  };
  return (
    <div className="e-con-inner topbar" style={topbarStyle}>
      <div
        className="elementor-element elementor-element-f6853c3 e-flex e-con-boxed e-con e-child"
        data-id="f6853c3 "
        data-element_type="container"
        data-settings='{"content_width":"boxed"}'>
        <div className="e-con-inner">
          <div
            className="elementor-element elementor-element-f866325 e-con-full e-flex e-con e-child"
            data-id="f866325"
            data-element_type="container"
            data-settings='{"content_width":"full"}'>
            <div
              data-settings='{"animation":"fadeInLeft"}'
              className="elementor-element elementor-element-ba15b96 elementor-widget elementor-widget-heading animated fadeInLeft"
              data-id="ba15b96"
              data-element_type="widget"
              data-widget_type="heading.default">
              <div className="elementor-widget-container"></div>
            </div>

            <div
              data-settings='{"animation":"fadeInLeft"}'
              className="elementor-element elementor-element-a9d19dd elementor-widget__width-initial elementor-widget elementor-widget-heading animated fadeInLeft"
              data-id="a9d19dd"
              data-element_type="widget"
              data-widget_type="heading.default">
              <div className="elementor-widget-container">
                <img
                  fetchpriority="high"
                  decoding="async"
                  width="800"
                  height="286"
                  src="/images/blue-ferrari.svg"
                  className="attachment-large size-large wp-image-58"
                  alt=""
                  srcSet="
                    /images/blue-ferrari.svg 881w,
                    /images/blue-ferrari.svg 300w,
                    /images/blue-ferrari.svg 768w,
                    /images/blue-ferrari.svg 800w
                  "
                  sizes="(max-width: 800px) 100vw, 800px"
                />
              </div>
            </div>
          </div>
          <div
            className="elementor-element elementor-element-74dd84c e-flex e-con-boxed e-con e-child"
            data-id="74dd84c"
            data-element_type="container"
            data-settings='{"content_width":"boxed"}'>
            <div className="e-con-inner">
              <div
                data-settings='{"animation":"fadeInRight"}'
                className="elementor-element elementor-element-3d3df9c elementor-widget elementor-widget-text-editor animated fadeInRight"
                data-id="3d3df9c"
                data-element_type="widget"
                data-widget_type="text-editor.default">
                <div className="elementor-widget-container">
                  <p>
                    At Lani, convenience meets luxury as we bring our elite
                    mobile detailing service directly to you. Experience the
                    ultimate in automotive care without leaving the comfort of
                    your home or office. From comprehensive interior
                    rejuvenation to impeccable exterior shine, our expert team
                    delivers excellence right to your doorstep. Elevate your
                    ride effortlessly - book your appointment now and let Lani
                    transform your vehicle into a masterpiece.
                  </p>
                </div>
              </div>
              <div
                data-settings='{"animation":"fadeInRight"}'
                className="elementor-element elementor-element-f676bd7 elementor-mobile-align-center elementor-widget elementor-widget-button animated fadeInRight"
                data-id="f676bd7"
                data-element_type="widget"
                data-widget_type="button.default">
                <div className="elementor-widget-container">
                  <div className="elementor-button-wrapper">
                    <Link
                      className="elementor-button elementor-button-link elementor-size-sm"
                      to="/services">
                      <span className="elementor-button-content-wrapper">
                        <span className="elementor-button-text">Book now!</span>
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <WeatherWidget />
    </div>
  );
};

export default withIntersectionObserver(Topbar);
