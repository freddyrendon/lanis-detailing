import React from "react";
import "./AboutUsGallery.css";

const AboutUsGallery = () => {
	return (
		<div className="home-about-left">
			<div className="home-about-top-img-container animated fadeInDown">
				<img
					decoding="async"
					src="/images/DetialingBlogPost.jpg"
					alt=""
					srcSet="
						        /images/DetialingBlogPost.jpg 185w,
						        /images/DetialingBlogPost.jpg 150w
						      "
					sizes="(max-width: 185px) 100vw, 185px"
				/>
			</div>
			<div className="home-about-btm-img-container animated fadeInLeft">
				<img
					loading="lazy"
					decoding="async"
					src="/images/About-Us-foto.png"
					alt=""
					srcSet="
		                /images/About-Us-foto.png 722w,
		                /images/About-Us-foto.png 300w
		              "
					sizes="(max-width: 722px) 100vw, 722px"
				/>
			</div>
			<div className="home-about-corner-img-container animated fadeInUp">
				<img
					loading="lazy"
					decoding="async"
					width="270"
					height="180"
					src="/images/service-01.jpg"
					className="attachment-large size-large wp-image-239"
					alt=""
				/>
			</div>
		</div>
	);
};

export default AboutUsGallery;
