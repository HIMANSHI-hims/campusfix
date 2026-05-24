import React, { useState } from 'react';
import { useToast } from '../context/ToastContext';
import './ContactPage.css';

export default function ContactPage() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    addToast('success', 'Message Sent!', "We'll get back to you within 24 hours.");
  };

  const contacts = [
    { icon: '📧', label: 'Email', value: 'campusfix@college.edu', sub: 'General queries' },
    { icon: '📞', label: 'Phone', value: '+91 98765 43210', sub: 'Mon–Fri, 9am–5pm' },
    { icon: '📍', label: 'Office', value: 'Admin Block, Room 101', sub: 'Campus Main Building' },
    { icon: '⏰', label: 'Hours', value: '9:00 AM – 5:00 PM', sub: 'Monday to Friday' },
  ];

  return (
    <div className="contact-page fade-in">
      <div className="cp-header">
        <h1>Contact Us</h1>
        <p>Have a question or need help? We're here for you.</p>
      </div>

      <div className="cp-body">
        <div className="cp-info">
          <div className="cpi-cards">
            {contacts.map((c, i) => (
              <div key={i} className="cpi-card card">
                <div className="cpic-icon">{c.icon}</div>
                <div>
                  <div className="cpic-label">{c.label}</div>
                  <div className="cpic-value">{c.value}</div>
                  <div className="cpic-sub">{c.sub}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="cpi-note card">
            <h3>🚨 Emergency Issues?</h3>
            <p>For critical emergencies like gas leaks, electrical fires, or safety hazards — please call the emergency line immediately or contact campus security at extension <strong>999</strong>.</p>
          </div>
        </div>

        <div className="cp-form-wrap">
          {submitted ? (
            <div className="cp-success card">
              <div className="cps-icon">✉️</div>
              <h2>Message Sent!</h2>
              <p>Thank you for reaching out. Our team will respond to your query within 24 business hours.</p>
              <button className="btn btn-primary" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', subject: '', message: '' }); }}>
                Send Another
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="cp-form card">
              <h3>Send a Message</h3>
              <div className="cp-row">
                <div className="form-group">
                  <label>Name</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} placeholder="Your name" required />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} placeholder="your@email.com" required />
                </div>
              </div>
              <div className="form-group">
                <label>Subject</label>
                <input value={form.subject} onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} placeholder="What's this about?" required />
              </div>
              <div className="form-group">
                <label>Message</label>
                <textarea value={form.message} onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                  rows={5} placeholder="Describe your issue or question in detail..." required />
              </div>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center', padding: '14px' }}>
                📨 Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
