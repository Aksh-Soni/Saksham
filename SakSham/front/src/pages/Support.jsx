import React, { useState } from "react";
import { FaHeadset, FaEnvelope, FaPhoneAlt, FaQuestionCircle, FaTimes } from "react-icons/fa";
import axios from "axios";
import { toast } from "react-toastify";

const SupportPage = () => {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await axios.post('http://localhost:8000/api/contact', form);
      toast.success('Message sent! We will get back to you soon.');
      setForm({ name: '', email: '', phone: '', subject: '', message: '' });
      setShowForm(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to send message.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gradient-to-b from-indigo-900 via-purple-700 to-pink-500 min-h-screen text-gray-200">

      {/* Hero */}
      <div className="relative text-center py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-6xl font-extrabold tracking-tight mb-6 text-white drop-shadow-lg">
            <span className="text-yellow-400">24/7</span> Support At Your Fingertips
          </h1>
          <p className="text-lg sm:text-xl font-light text-gray-300 mb-8">
            Our dedicated support team is ready to assist you, anytime and anywhere.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="px-10 py-4 bg-yellow-500 text-black font-bold text-lg rounded-full shadow-lg hover:bg-yellow-400 hover:scale-105 transform transition-transform duration-300"
          >
            Get in Touch
          </button>
        </div>
      </div>

      {/* Contact Methods */}
      <section className="py-16 px-6 bg-gray-100 text-gray-900 rounded-tl-3xl rounded-tr-3xl">
        <h2 className="text-4xl font-bold text-center mb-12 text-pink-600">How Can We Help You?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { icon: <FaHeadset className="text-indigo-600" />, title: "Live Chat", description: "Chat with us instantly for real-time help." },
            { icon: <FaPhoneAlt className="text-green-500" />, title: "Phone Support", description: "Call our team anytime for assistance." },
            { icon: <FaEnvelope className="text-yellow-500" />, title: "Email Support", description: "Drop us an email for a detailed response." },
          ].map((item, i) => (
            <div key={i} className="bg-white shadow-xl rounded-xl p-8 text-center hover:-translate-y-2 hover:shadow-2xl transition-transform duration-300">
              <div className="text-6xl mb-6">{item.icon}</div>
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-600">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-900 to-indigo-700 text-gray-200">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-4xl font-extrabold mb-10">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {[
              { question: "How can I apply for scholarships?", answer: "Visit our portal and follow the easy application process step-by-step." },
              { question: "Is the application process free?", answer: "Yes, applying for scholarships through SAKSHAM is completely free." },
              { question: "How can I track my application?", answer: "Track your application status on your personal dashboard." },
            ].map((faq, i) => (
              <div key={i} className="bg-white text-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <FaQuestionCircle className="text-4xl text-indigo-600 mb-4 mx-auto" />
                <h3 className="text-2xl font-bold mb-2">{faq.question}</h3>
                <p className="text-gray-600">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-gray-800 text-white rounded-bl-3xl rounded-br-3xl">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-6">Still Have Questions?</h2>
          <p className="text-lg mb-8">Connect with our support team to get personalized solutions.</p>
          <button
            onClick={() => setShowForm(true)}
            className="px-10 py-4 bg-pink-500 rounded-full text-lg font-bold shadow-lg hover:scale-105 transform transition-transform duration-300"
          >
            Contact Us Now
          </button>
        </div>
      </section>

      {/* Contact Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-8 relative text-gray-800">
            <button onClick={() => setShowForm(false)} className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
              <FaTimes size={18} />
            </button>
            <h2 className="text-2xl font-bold text-indigo-700 mb-1">Contact Us</h2>
            <p className="text-sm text-gray-400 mb-6">Fill in the form and our team will get back to you.</p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="flex gap-4">
                <div className="flex-1">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Full Name *</label>
                  <input
                    name="name" value={form.name} onChange={handleChange} required
                    placeholder="Your name"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-xs font-medium text-gray-500 mb-1">Phone</label>
                  <input
                    name="phone" value={form.phone} onChange={handleChange}
                    placeholder="Optional"
                    className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Email *</label>
                <input
                  name="email" type="email" value={form.email} onChange={handleChange} required
                  placeholder="you@example.com"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Subject *</label>
                <input
                  name="subject" value={form.subject} onChange={handleChange} required
                  placeholder="What is this about?"
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Message *</label>
                <textarea
                  name="message" value={form.message} onChange={handleChange} required
                  rows={4} placeholder="Describe your issue or question..."
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg outline-none focus:border-indigo-400 focus:ring-2 focus:ring-indigo-50 resize-none"
                />
              </div>

              <div className="flex gap-3 pt-1">
                <button type="button" onClick={() => setShowForm(false)}
                  className="flex-1 py-2.5 border border-gray-200 text-gray-600 rounded-lg text-sm hover:bg-gray-50 transition">
                  Cancel
                </button>
                <button type="submit" disabled={loading}
                  className="flex-1 py-2.5 bg-indigo-500 hover:bg-indigo-600 disabled:bg-indigo-300 text-white text-sm font-medium rounded-lg transition">
                  {loading ? 'Sending...' : 'Send Message'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default SupportPage;
