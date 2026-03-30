import { useState } from 'react';
import { Mail, Phone, MapPin, Send } from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    interest: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div>
      <section className="bg-gradient-to-r from-primary to-primary-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6">
            Speak With Our Team
          </h1>
          <p className="text-xl text-gray-300">
            Get in touch to learn more about private market opportunities
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-primary mb-6">Contact Information</h2>
                  <div className="space-y-6">
                    <div className="flex items-start">
                      <MapPin className="text-accent mt-1 mr-4 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold text-primary mb-1">Address</p>
                        <p className="text-gray-600">Level 17</p>
                        <p className="text-gray-600">1 Market Street</p>
                        <p className="text-gray-600">Sydney NSW 2000</p>
                        <p className="text-gray-600">Australia</p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Mail className="text-accent mt-1 mr-4 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold text-primary mb-1">Email</p>
                        <a href="mailto:info@5capcapital.com" className="text-gray-600 hover:text-accent transition-colors">
                          info@5capcapital.com
                        </a>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <Phone className="text-accent mt-1 mr-4 flex-shrink-0" size={24} />
                      <div>
                        <p className="font-semibold text-primary mb-1">Phone</p>
                        <a href="tel:+61280000000" className="text-gray-600 hover:text-accent transition-colors">
                          +61 2 8000 0000
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                  <h3 className="font-semibold text-primary mb-3">Office Hours</h3>
                  <p className="text-gray-600 text-sm">Monday - Friday</p>
                  <p className="text-gray-600 text-sm">9:00 AM - 5:00 PM AEDT</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-gray-50 rounded-2xl p-8 md:p-12 border border-gray-200">
                <h2 className="text-2xl font-bold text-primary mb-6">Send Us a Message</h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-primary mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                      placeholder="John Smith"
                    />
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-primary mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-sm font-semibold text-primary mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                        placeholder="+61 400 000 000"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="interest" className="block text-sm font-semibold text-primary mb-2">
                      Investment Interest *
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      required
                      value={formData.interest}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    >
                      <option value="">Select your area of interest</option>
                      <option value="space">Space & Aerospace</option>
                      <option value="ai">Artificial Intelligence</option>
                      <option value="fintech">Financial Technology</option>
                      <option value="data">Data Infrastructure</option>
                      <option value="internet">Internet Infrastructure</option>
                      <option value="general">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-primary mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      required
                      value={formData.message}
                      onChange={handleChange}
                      rows={6}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                      placeholder="Tell us about your investment objectives and any questions you may have..."
                    />
                  </div>

                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
                    <p className="text-sm text-gray-700">
                      <strong className="text-primary">Investor Disclaimer:</strong> By submitting this form, you
                      acknowledge that private market investments involve significant risk including potential loss of
                      capital and illiquidity. All opportunities are subject to investor suitability and eligibility
                      requirements.
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full md:w-auto inline-flex items-center justify-center px-8 py-4 bg-accent text-primary font-semibold rounded-lg hover:bg-accent-light transition-colors"
                  >
                    <Send size={20} className="mr-2" />
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
