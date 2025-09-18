import React, { useState } from 'react';
import emailjs from 'emailjs-com';
import validator from 'validator';
import "./Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    number: '',
    textarea: ''
  });

  const [errormsg, setErrorMsg] = useState('');
  const [successmsg, setSuccessMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const validateForm = () => {
    if (formData.name.trim() === '') {
      setErrorMsg('Please provide a valid name');
      return false;
    }
    if (!validator.isEmail(formData.email)) {
      setErrorMsg('Please provide a valid email');
      return false;
    }
    if (!/^\d{10}$/.test(formData.number)) {
      setErrorMsg('Please provide a valid 10-digit phone number');
      return false;
    }
    if (formData.textarea.trim() === '') {
      setErrorMsg('Please provide a valid message');
      return false;
    }
    setErrorMsg('');
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    const templateParams = {
      name: formData.name,
      email: formData.email,
      number: formData.number,
      message: formData.textarea
    };

    emailjs.send('service_96cw4bb', 'template_zl1qs9n', templateParams, 'Dq6p65sXJ_kTzc9IU')
      .then((response) => {
        setSuccessMsg('Message sent successfully!');
        setFormData({
          name: '',
          email: '',
          number: '',
          textarea: ''
        });
      }, (error) => {
        console.error('Error:', error);
        setErrorMsg('Error sending message');
      });
  };

  return (
    <section className="contact" id="contact">
      <h2 className="section_title">Contact Us</h2>
      <div className="section_container">
        <div className="contact_container">
          <div className="contact_form">
            {errormsg && <p className="error-message">{errormsg}</p>}
            {successmsg && <p className="success-message">{successmsg}</p>}
            <form action="#" id="myForm" onSubmit={handleSubmit}>
              <div className="field">
                <label htmlFor="name">Full Name</label>
                <input
                  type="text"
                  id="name"
                  placeholder="Your Name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="email">Your Email</label>
                <input
                  type="email"
                  id="email"
                  placeholder="Your Email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="number">Your Number</label>
                <input
                  type="tel"
                  id="number"
                  placeholder="Your Contact Number"
                  required
                  value={formData.number}
                  onChange={handleChange}
                />
              </div>
              <div className="field">
                <label htmlFor="textarea">Textarea</label>
                <textarea
                  name="textarea"
                  id="textarea"
                  placeholder="Your Message"
                  required
                  value={formData.textarea}
                  onChange={handleChange}
                ></textarea>
              </div>

              <button className="button" type="submit" id="submit">Submit</button>
            </form>
          </div>

          <div className="contact_text">
            <div className="contact_items">
              <i className="bx bx-current-location"></i>
              <div className="contact_details">
                <h3>Our Location</h3>
                <p>Chennai, TamilNadu</p>
              </div>
            </div>
            <div className="contact_items">
              <i className="bx bxs-envelope"></i>
              <div className="contact_details">
                <h3>General Enquiries</h3>
                <p>coffeeshop@xyz.com</p>
              </div>
            </div>
            <div className="contact_items">
              <i className="bx bxs-phone-call"></i>
              <div className="contact_details">
                <h3>Call Us</h3>
                <p>+01 92728239</p>
              </div>
            </div>
            <div className="contact_items">
              <i className="bx bxs-time-five"></i>
              <div className="contact_details">
                <h3>Our Timing</h3>
                <p>Mon-Sun : 10:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;

