import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Stethoscope, 
  Mail, 
  Phone, 
  MapPin, 
  Brain,
  Users,
  Calendar,
  Shield,
  Twitter,
  Facebook,
  Linkedin,
  Instagram,
  ArrowUp
} from 'lucide-react';

const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerLinks = {
    Platform: [
      { name: 'AI Analysis', path: '/predictive-engine', icon: Brain },
      { name: 'Care Circle', path: '/care-circle', icon: Users },
      { name: 'Scheduler', path: '/medication-scheduler', icon: Calendar },
      { name: 'Privacy & Security', path: '/privacy', icon: Shield },
    ],
    Company: [
      { name: 'About Us', path: '/about' },
      { name: 'Contact', path: '/contact' },
      { name: 'Careers', path: '/careers' },
      { name: 'Press', path: '/press' },
    ],
    Resources: [
      { name: 'Help Center', path: '/help' },
      { name: 'API Documentation', path: '/docs' },
      { name: 'Medical Guidelines', path: '/guidelines' },
      { name: 'Research', path: '/research' },
    ],
    Legal: [
      { name: 'Terms of Service', path: '/terms' },
      { name: 'Privacy Policy', path: '/privacy' },
      { name: 'Cookie Policy', path: '/cookies' },
      { name: 'HIPAA Compliance', path: '/hipaa' },
    ]
  };

  const socialLinks = [
    { icon: Twitter, href: '#', color: 'from-blue-400 to-blue-600' },
    { icon: Facebook, href: '#', color: 'from-blue-600 to-indigo-600' },
    { icon: Linkedin, href: '#', color: 'from-blue-700 to-blue-900' },
    { icon: Instagram, href: '#', color: 'from-pink-500 to-purple-600' },
  ];

  return (
    <footer className="relative bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.1, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.3, 0.1]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
      </div>

      {/* Curved top border */}
      <div className="absolute top-0 left-0 right-0 h-12">
        <svg
          className="w-full h-full"
          viewBox="0 0 1200 50"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,50 Q300,10 600,25 T1200,50 L1200,0 L0,0 Z"
            fill="url(#footerGradient)"
          />
          <defs>
            <linearGradient id="footerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1f2937" />
              <stop offset="50%" stopColor="#1e40af" />
              <stop offset="100%" stopColor="#7c3aed" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-8">
        {/* Main footer content */}
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Company info */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-3 mb-6">
              <motion.div
                whileHover={{ rotate: 360, scale: 1.1 }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <Stethoscope className="w-7 h-7 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full animate-pulse"></div>
              </motion.div>
              <div>
                <h1 className="text-2xl font-bold font-host-grotesk">MedGuide</h1>
                <p className="text-xs text-gray-300">AI Healthcare Assistant</p>
              </div>
            </Link>
            
            <p className="text-gray-300 font-schibsted-grotesk text-sm leading-relaxed mb-6">
              Revolutionizing healthcare through intelligent AI analysis, personalized medication management, 
              and secure care coordination. Your health, our intelligence.
            </p>

            <div className="space-y-3 mb-6">
              <div className="flex items-center space-x-3 text-sm">
                <Mail className="w-4 h-4 text-cyan-400" />
                <span className="text-gray-300">support@medguide.ai</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <Phone className="w-4 h-4 text-cyan-400" />
                <span className="text-gray-300">+1 (555) 123-MEDS</span>
              </div>
              <div className="flex items-center space-x-3 text-sm">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span className="text-gray-300">San Francisco, CA</span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex space-x-3">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={index}
                  href={social.href}
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-10 h-10 bg-gradient-to-r ${social.color} rounded-xl flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow`}
                >
                  <social.icon className="w-5 h-5 text-white" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-lg font-bold font-host-grotesk mb-4 text-white">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.path}
                      className="text-gray-300 hover:text-cyan-400 transition-colors text-sm font-schibsted-grotesk flex items-center space-x-2 group"
                    >
                      {link.icon && (
                        <link.icon className="w-4 h-4 text-gray-400 group-hover:text-cyan-400 transition-colors" />
                      )}
                      <span>{link.name}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Scroll to top button */}
        <motion.button
          onClick={scrollToTop}
          whileHover={{ scale: 1.1, y: -3 }}
          whileTap={{ scale: 0.9 }}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl hover:shadow-3xl transition-shadow z-50"
        >
          <ArrowUp className="w-6 h-6 text-white" />
        </motion.button>

        {/* Bottom section */}
        <div className="border-t border-gray-700 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400 text-sm font-schibsted-grotesk">
                © 2025 MedGuide Inc. All rights reserved.
              </p>
              <p className="text-gray-500 text-xs font-schibsted-grotesk mt-1">
                HIPAA Compliant • FDA Guidelines • WHO Standards
              </p>
            </div>

            <div className="flex items-center space-x-6 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-gray-300 font-schibsted-grotesk">AI Systems Online</span>
              </div>
              <div className="flex items-center space-x-2">
                <Shield className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300 font-schibsted-grotesk">99.9% Uptime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Medical disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mt-8 p-6 bg-gradient-to-r from-amber-500/10 to-orange-500/10 rounded-2xl border border-amber-500/20"
        >
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-gradient-to-r from-amber-400 to-orange-500 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <div>
              <h4 className="text-amber-400 font-semibold font-schibsted-grotesk mb-2">
                Important Medical Disclaimer
              </h4>
              <p className="text-gray-300 text-sm font-schibsted-grotesk leading-relaxed">
                MedGuide provides AI-powered health insights based on WHO guidelines and peer-reviewed research 
                for educational purposes only. This platform does not replace professional medical advice, diagnosis, 
                or treatment. Always consult qualified healthcare providers for medical decisions. In emergencies, 
                contact your local emergency services immediately.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;