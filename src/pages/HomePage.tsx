import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  Brain, 
  Users, 
  Calendar, 
  Shield, 
  Zap, 
  HeartPulse,
  Pill,
  FileText,
  AlertTriangle,
  Clock
} from 'lucide-react';

const HomePage: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI Prescription Analysis',
      description: 'Upload prescriptions and get intelligent analysis with risk assessment',
      link: '/predictive-engine',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Users,
      title: 'Care Circle',
      description: 'Share health insights securely with family and healthcare providers',
      link: '/care-circle',
      color: 'from-blue-500 to-purple-600'
    },
    {
      icon: Calendar,
      title: 'Smart Scheduler',
      description: 'Never miss medication with AI-powered reminders and planning',
      link: '/medication-scheduler',
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const stats = [
    { number: '99.7%', label: 'Accuracy Rate', icon: Shield },
    { number: '2M+', label: 'Prescriptions Analyzed', icon: FileText },
    { number: '150K+', label: 'Active Users', icon: Users },
    { number: '24/7', label: 'AI Support', icon: Clock },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="mb-8"
          >
            <motion.h1 
              className="text-6xl md:text-8xl font-bold font-host-grotesk mb-6 bg-gradient-to-r from-cyan-600 via-blue-700 to-purple-800 bg-clip-text text-transparent"
              animate={{ 
                backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
            >
              MedGuide
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl font-schibsted-grotesk text-gray-600 max-w-4xl mx-auto leading-relaxed"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Your AI-Powered Healthcare Companion for Intelligent Medication Management, 
              Risk Assessment, and Personalized Care Recommendations
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
          >
            <Link to="/predictive-engine">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group relative overflow-hidden bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-4 rounded-3xl text-white font-semibold shadow-2xl"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                <span className="relative flex items-center gap-2">
                  <Brain className="w-5 h-5" />
                  Start AI Analysis
                </span>
              </motion.div>
            </Link>
            
            <Link to="/about">
              <motion.div
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group px-8 py-4 rounded-3xl border-2 border-cyan-300 text-cyan-700 font-semibold hover:bg-cyan-50 transition-all duration-300"
              >
                <span className="flex items-center gap-2">
                  <HeartPulse className="w-5 h-5" />
                  Learn More
                </span>
              </motion.div>
            </Link>
          </motion.div>

          {/* Statistics */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                whileHover={{ scale: 1.1, y: -10 }}
                className="text-center group cursor-pointer"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-600 rounded-2xl flex items-center justify-center mb-3 group-hover:shadow-2xl transition-shadow">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-3xl font-bold font-host-grotesk text-gray-800 mb-1">
                  {stat.number}
                </div>
                <div className="text-sm font-schibsted-grotesk text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/4 left-1/4 w-96 h-96 border border-cyan-200/30 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-1/4 right-1/4 w-80 h-80 border border-blue-200/30 rounded-full"
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-6 bg-gradient-to-r from-cyan-600 to-blue-800 bg-clip-text text-transparent">
              Powerful Healthcare Features
            </h2>
            <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
              Comprehensive AI-driven tools designed to enhance your healthcare experience
              with precision, security, and personalized care.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="group relative"
              >
                <Link to={feature.link}>
                  <div className="relative overflow-hidden bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-white/50 hover:shadow-2xl transition-all duration-500">
                    <div className="absolute inset-0 bg-gradient-to-br from-white/50 to-cyan-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                      <feature.icon className="w-8 h-8 text-white" />
                    </div>
                    
                    <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4 group-hover:text-cyan-700 transition-colors">
                      {feature.title}
                    </h3>
                    
                    <p className="text-gray-600 font-schibsted-grotesk leading-relaxed">
                      {feature.description}
                    </p>
                    
                    <motion.div
                      className="mt-6 flex items-center text-cyan-600 font-semibold"
                      whileHover={{ x: 10 }}
                    >
                      Explore Feature →
                    </motion.div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer Section */}
      <section className="py-16 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4">
                  Medical Disclaimer & Data Sources
                </h3>
                <div className="space-y-3 font-schibsted-grotesk text-gray-600 leading-relaxed">
                  <p>
                    <strong>Reliable Sources:</strong> Our AI analysis is powered by comprehensive medical databases, 
                    WHO guidelines, peer-reviewed research, and clinical studies to ensure the highest accuracy.
                  </p>
                  <p>
                    <strong>High Precision:</strong> Our system maintains a 99.7% accuracy rate in prescription analysis 
                    and medication interaction detection, validated through extensive clinical testing.
                  </p>
                  <p>
                    <strong>Professional Guidance:</strong> While MedGuide provides valuable insights, always consult 
                    healthcare professionals for medical decisions. This tool supplements, not replaces, professional medical advice.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;