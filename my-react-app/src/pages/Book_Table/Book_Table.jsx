import React, { useState } from 'react';
import validator from 'validator';
import "./Book_Table.css";

function BookTable() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone_number: '',
    date: '',
    time: ''
  });
  const [errormsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validation_form = () => {
    if (formData.name.length <= 0) {
      setErrorMsg('Please provide a valid name');
      return false;
    }
    if (!validator.isEmail(formData.email)) {
      setErrorMsg('Please provide a valid email');
      return false;
    }
    if (!/^\d{10}$/.test(formData.phone_number)) {
      setErrorMsg('Please provide a valid 10-digit phone number');
      return false;
    }
    if (!validator.isDate(formData.date)) {
      setErrorMsg('Please provide a valid date');
      return false;
    }
    if (!/^\d{2}:\d{2}$/.test(formData.time)) {
      setErrorMsg('Please provide a valid time');
      return false;
    }

    setErrorMsg('');
    return true;
  }

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validation_form()) {
      return;
    }

    fetch('http://localhost:3001/reserve', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(formData),
    })
      .then(response => response.text())
      .then(data => {
        alert('Reservation successful!');
        setFormData({
          name: '',
          email: '',
          phone_number: '',
          date: '',
          time: ''
        });
      })
      .catch(error => {
        console.error('Error:', error);
        alert('Error saving reservation');
      });
  };

  return (
    <body>
    <div className="container mt-5">
      <h1 className="text-center">Café Table Reservation</h1>
      {errormsg && <p className="error-message">{errormsg}</p>}
      <form id="reservation-form" className="mt-4" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input
            name="name"
            type="text"
            className="form-control"
            id="name"
            placeholder="Enter your name"
            required
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            name="email"
            type="email"
            className="form-control"
            id="email"
            placeholder="Enter your email"
            required
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="phone_number">Phone Number</label>
          <input
            name="phone_number"
            type="tel"
            className="form-control"
            id="phone_number"
            placeholder="Enter your phone number"
            required
            value={formData.phone_number}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="date">Date</label>
          <input
            name="date"
            type="date"
            className="form-control"
            id="date"
            required
            value={formData.date}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label htmlFor="time">Time</label>
          <input
            name="time"
            type="time"
            className="form-control"
            id="time"
            required
            value={formData.time}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary btn-block">Book Table</button>
      </form>
    </div>
    </body>
  );
}

export default BookTable;
