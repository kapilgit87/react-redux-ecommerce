
import "./Contact.css";
import Footer from "./Footer";
import Header from "./Header";

const Contact = () => {
  return (
    <div>


   <Header></Header>
    <div className="contact-container">
      <h1 className="contact-title">Contact E Smartcart Beautiy</h1>
      <p className="contact-subtitle">
        We’d love to hear from you! Please fill out the form below.
      </p>

      <div className="contact-content">
        {/* Contact Info */}
        <div className="contact-info">
          <h3>Get in Touch</h3>
          <p><strong>Email:</strong> support@esmartcart.com</p>
          <p><strong>Phone:</strong> +91 9854587589</p>
          <p><strong>Address:</strong> Bareilly, Uttar Pradesh</p>
        </div>

        {/* Contact Form */}
        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <input type="text" placeholder="Subject" />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>

<Footer></Footer>
     </div>
  );
};

export default Contact;
