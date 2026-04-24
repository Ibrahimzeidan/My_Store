import { useState } from 'react';

import MessageBox from '../components/MessageBox';
import { submitContactMessage } from '../services/contact';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    try {
      await submitContactMessage(formData);
      setMessage('Your message has been sent.');
      setError('');
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
      });
    } catch (submitError) {
      setError(submitError.message);
      setMessage('');
    }
  }

  return (
    <div className="form-page">
      <form className="form-card" onSubmit={handleSubmit}>
        <h1>Contact Us</h1>
        <p>Send a message and it will be stored in Django Admin for review.</p>

        {message && <MessageBox variant="success">{message}</MessageBox>}
        {error && <MessageBox variant="error">{error}</MessageBox>}

        <label>
          Name
          <input name="name" value={formData.name} onChange={handleChange} required />
        </label>

        <label>
          Email
          <input name="email" type="email" value={formData.email} onChange={handleChange} required />
        </label>

        <label>
          Subject
          <input name="subject" value={formData.subject} onChange={handleChange} required />
        </label>

        <label>
          Message
          <textarea name="message" value={formData.message} onChange={handleChange} required />
        </label>

        <button className="button w-full sm:w-auto" type="submit">
          Send Message
        </button>
      </form>
    </div>
  );
}
