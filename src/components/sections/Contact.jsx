// import React from 'react';
// import '../../css/ContactPage.css'

// const ContactPage = () => {
//   return (
//     <div className="page-container">
//       <h1 className="page-title">Contact Us</h1>
//       <div className="container">
//         <div className="left-container">
//           <h1>Get In Touch</h1>
//           <p>Contact during business hours to schedule at</p>
//           <div className="contact-info">
//             <div className="phone">
//               <i className="fa fa-phone" aria-hidden="true"></i>
//               <p>718555555</p>
//             </div>
//             <p><a href="tel:718555555">Call Us</a></p>
//             <div className="email">
//               <i className="fa fa-envelope" aria-hidden="true"></i>
//               <p>test123@aa.io</p>
//             </div>
//             <p><a href="mailto:test123@aa.io">Send Email</a></p>
//           </div>
//           <div className="business-hours">
//             <h2>Business Hours</h2>
//             <p>Monday – Saturday  9:30AM – 7:30PM</p>
//             <p>Sunday  12:00PM – 5:00PM</p>
//           </div>
//         </div>
//         <div className="right-container">
//           <div className="form-box">
//             <h2 className="form-title">Ask Us About Our Car Detailing Services</h2>
//             <form action="/send-message" method="post">
//               <label htmlFor="name">Name:</label>
//               <input type="text" id="name" name="name" placeholder="Your Name" required />
//               <label htmlFor="email">Email:</label>
//               <input type="email" id="email" name="email" placeholder="Your Email Address" required />
//               <label htmlFor="message">Message:</label>
//               <textarea id="message" name="message" placeholder="Your Message" rows="4" required></textarea>
//               <button type="submit">Send Message</button>
//             </form>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ContactPage;

import React from 'react';
import '../../css/ContactPage.css';

const ContactPage = () => {
  return (
    <div className="page-container">
      <h1 className="page-title">Contact Us</h1>
      <div className="container">
        <div className="left-container">
          <h1 className="left-title">Get In Touch</h1>
          <p>Contact during business hours to schedule at</p>
          <div className="contact-info">
            <div className="phone">
              <i className="fa fa-phone" aria-hidden="true"></i>
              <p>718555555</p>
            </div>
            <p><a href="tel:718555555">Call Us</a></p>
            <div className="email">
              <i className="fa fa-envelope" aria-hidden="true"></i>
              <p>test123@aa.io</p>
            </div>
            <p><a href="mailto:test123@aa.io">Send Email</a></p>
          </div>
          <div className="business-hours">
            <h2 className="business-hours-title">Business Hours</h2>
            <p>Monday – Saturday  9:30AM – 7:30PM</p>
            <p>Sunday  12:00PM – 5:00PM</p>
          </div>
        </div>
        <div className="right-container">
          <div className="form-box">
            <h2 className="form-title">Ask Us About Our Car Detailing Services</h2>
            <form action="/send-message" method="post">
              <label htmlFor="name">Name:</label>
              <input type="text" id="name" name="name" placeholder="Your Name" required />
              <label htmlFor="email">Email:</label>
              <input type="email" id="email" name="email" placeholder="Your Email Address" required />
              <label htmlFor="message">Message:</label>
              <textarea id="message" name="message" placeholder="Your Message" rows="4" required></textarea>
              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;