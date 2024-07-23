import React from "react";
import "../../css/FAQPage.css"

const FAQPage = () => {
    return (
        <div className="faq-container">
            <h1 className="faq-title">FAQ</h1>
            <div className="faq-item">
                <h2 className="faq-question">Q: What is a detail?</h2>
                <p className="faq-answer">
                    A: A detail is a thorough cleaning of your vehicle. It includes a comprehensive interior and exterior cleaning of your car. This includes but is not limited to vacuuming, shampooing, waxing, and polishing.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: What are "packages"?</h2>
                <p className="faq-answer">
                    A: Our packages are to be considered a sample of our services as they provide a general aspect of our work for a very generous price.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: What services do you offer?</h2>
                <p className="faq-answer">
                    A: BP Detailers offers a variety of car detailing services, including interior and exterior detailing, ceramic coating, engine detailing, scratch/swirl removal, trim protection, and many more.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: How long does a typical car detailing take?</h2>
                <p className="faq-answer">
                    A: The length of time required for a car detailing depends on the condition of the vehicle and the services requested. Generally, a full interior and exterior detailing takes anywhere from 6-8 hours.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: What is the cost of your services?</h2>
                <p className="faq-answer">
                    A: The cost of our services varies depending on the services requested. Please click here to see our booking prices.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: Do you guarantee your work?</h2>
                <p className="faq-answer">
                    A: Yes, we guarantee all of our work. If you are not satisfied with the results of your detailing service, please contact us and we will work with you to make it right.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: Do you offer mobile detailing services?</h2>
                <p className="faq-answer">
                    A: Yes, we offer mobile detailing services and can come to your location to perform the car detailing services.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: What payment methods do you accept?</h2>
                <p className="faq-answer">
                    A: We accept payments via cash, Zelle, Venmo, PayPal, and Cashapp.
                </p>
            </div>
            <div className="faq-item">
                <h2 className="faq-question">Q: How often should I get my car detailed?</h2>
                <p className="faq-answer">
                    A: Depending on your lifestyle, we recommend getting your car detailed every 3-6 months.
                </p>
            </div>
        </div>
    );
};

export default FAQPage;