import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  MessageSquare, 
  Phone, 
  MapPin, 
  Send,
  Clock,
  HeadphonesIcon,
  AlertTriangle,
  CheckCircle
} from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
    urgency: 'normal'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: '',
        urgency: 'normal'
      });
    }, 3000);
  };

  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get detailed responses within 24 hours',
      contact: 'support@medguide.ai',
      color: 'from-blue-500 to-cyan-600'
    },
    {
      icon: MessageSquare,
      title: 'Live Chat',
      description: 'Instant help from our support team',
      contact: 'Available 24/7',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Speak directly with our specialists',
      contact: '+1 (555) 123-MEDS',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: AlertTriangle,
      title: 'Emergency Line',
      description: 'Critical medical questions only',
      contact: '+1 (555) 911-HELP',
      color: 'from-red-500 to-orange-600'
    }
  ];

  const offices = [
    {
      city: 'San Francisco',
      address: '123 Healthcare Blvd, Suite 400',
      phone: '+1 (415) 555-0123',
      timezone: 'PST'
    },
    {
      city: 'New York',
      address: '456 Medical Center Ave, Floor 12',
      phone: '+1 (212) 555-0456',
      timezone: 'EST'
    },
    {
      city: 'London',
      address: '789 Harley Street, Suite 200',
      phone: '+44 20 7555 0789',
      timezone: 'GMT'
    }
  ];

  const faqs = [
    {
      question: 'Is my health data secure?',
      answer: 'Yes, we use end-to-end encryption and follow HIPAA guidelines to protect your data.'
    },
    {
      question: 'How accurate is the AI analysis?',
      answer: 'Our AI maintains a 99.7% accuracy rate, validated through clinical testing.'
    },
    {
      question: 'Can I use MedGuide for emergency situations?',
      answer: 'MedGuide provides insights but is not for emergencies. Call 911 for urgent medical needs.'
    },
    {
      question: 'How do I add family members to my Care Circle?',
      answer: 'Go to the Care Circle section and use the "Add Member" feature with their email.'
    }
  ];

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <HeadphonesIcon className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-4 bg-gradient-to-r from-cyan-600 to-blue-800 bg-clip-text text-transparent">
            Get in Touch
          </h1>
          <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
            Our dedicated support team is here to help you with any questions about MedGuide, 
            your health analysis, or technical assistance. We're available 24/7 for your needs.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h2 className="text-3xl font-bold font-host-grotesk mb-6 text-gray-800">
                Send Us a Message
              </h2>
              
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-2">
                    Message Sent!
                  </h3>
                  <p className="text-gray-600 font-schibsted-grotesk">
                    Thank you for contacting us. We'll get back to you within 24 hours.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                        className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({...formData, subject: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                      placeholder="What can we help you with?"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                      Priority Level
                    </label>
                    <select
                      value={formData.urgency}
                      onChange={(e) => setFormData({...formData, urgency: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                    >
                      <option value="normal">Normal - Response within 24 hours</option>
                      <option value="urgent">Urgent - Response within 4 hours</option>
                      <option value="critical">Critical - Immediate response needed</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({...formData, message: e.target.value})}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all resize-none"
                      placeholder="Please provide details about your question or issue..."
                    />
                  </div>
                  
                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-semibold font-schibsted-grotesk shadow-lg hover:shadow-xl transition-all flex items-center justify-center space-x-2"
                  >
                    <Send className="w-5 h-5" />
                    <span>Send Message</span>
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>

          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact Methods */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                Contact Methods
              </h3>
              
              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center space-x-4 p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all cursor-pointer"
                  >
                    <div className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center`}>
                      <method.icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold font-schibsted-grotesk text-gray-800">
                        {method.title}
                      </h4>
                      <p className="text-sm text-gray-600">{method.description}</p>
                      <p className="text-sm font-medium text-cyan-600">{method.contact}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Office Locations */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-2">
                <MapPin className="w-6 h-6 text-purple-600" />
                <span>Our Offices</span>
              </h3>
              
              <div className="space-y-6">
                {offices.map((office, index) => (
                  <motion.div
                    key={office.city}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="border-l-4 border-purple-400 pl-4"
                  >
                    <h4 className="font-bold font-schibsted-grotesk text-gray-800 text-lg">
                      {office.city}
                    </h4>
                    <p className="text-sm text-gray-600 mb-1">{office.address}</p>
                    <p className="text-sm text-gray-600 mb-1">{office.phone}</p>
                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">
                      {office.timezone}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-2">
                <Clock className="w-6 h-6 text-green-600" />
                <span>Business Hours</span>
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-xl">
                  <span className="font-medium font-schibsted-grotesk text-gray-800">AI Support</span>
                  <span className="text-green-600 font-semibold">24/7 Available</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-blue-50 rounded-xl">
                  <span className="font-medium font-schibsted-grotesk text-gray-800">Live Chat</span>
                  <span className="text-blue-600 font-semibold">24/7 Available</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-purple-50 rounded-xl">
                  <span className="font-medium font-schibsted-grotesk text-gray-800">Phone Support</span>
                  <span className="text-purple-600 font-semibold">9 AM - 9 PM EST</span>
                </div>
                <div className="flex justify-between items-center p-3 bg-red-50 rounded-xl">
                  <span className="font-medium font-schibsted-grotesk text-gray-800">Emergency Line</span>
                  <span className="text-red-600 font-semibold">24/7 Critical Only</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* FAQ Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-16"
        >
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
            <h3 className="text-3xl font-bold font-host-grotesk mb-8 text-gray-800 text-center">
              Frequently Asked Questions
            </h3>
            
            <div className="grid md:grid-cols-2 gap-6">
              {faqs.map((faq, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="p-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl"
                >
                  <h4 className="font-bold font-schibsted-grotesk text-gray-800 mb-3">
                    {faq.question}
                  </h4>
                  <p className="text-gray-600 font-schibsted-grotesk text-sm leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Contact;