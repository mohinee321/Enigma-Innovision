import React from 'react';
import { motion } from 'framer-motion';
import { 
  HeartPulse, 
  Shield, 
  Brain, 
  Users, 
  Award, 
  Globe,
  CheckCircle,
  Star,
  Target,
  Zap
} from 'lucide-react';

const About: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'Advanced AI Technology',
      description: 'Our proprietary AI algorithms analyze millions of medical data points to provide accurate, personalized healthcare insights.',
      color: 'from-cyan-500 to-blue-600'
    },
    {
      icon: Shield,
      title: 'Privacy & Security First',
      description: 'End-to-end encryption, HIPAA compliance, and anonymized data processing ensure your health information stays secure.',
      color: 'from-green-500 to-emerald-600'
    },
    {
      icon: Globe,
      title: 'WHO Guidelines Compliant',
      description: 'All recommendations are based on World Health Organization standards and peer-reviewed medical research.',
      color: 'from-purple-500 to-pink-600'
    },
    {
      icon: Award,
      title: '99.7% Accuracy Rate',
      description: 'Validated through extensive clinical testing and continuous machine learning improvements.',
      color: 'from-orange-500 to-red-600'
    }
  ];

  const stats = [
    { number: '2M+', label: 'Prescriptions Analyzed', icon: CheckCircle },
    { number: '150K+', label: 'Active Users', icon: Users },
    { number: '50+', label: 'Healthcare Partners', icon: HeartPulse },
    { number: '99.7%', label: 'Accuracy Rate', icon: Target },
  ];

  const team = [
    {
      name: 'Dr. Sarah Chen',
      role: 'Chief Medical Officer',
      specialty: 'Internal Medicine & AI Healthcare',
      image: 'SC'
    },
    {
      name: 'Alex Rodriguez',
      role: 'CTO',
      specialty: 'AI/ML & Healthcare Technology',
      image: 'AR'
    },
    {
      name: 'Dr. Michael Thompson',
      role: 'Head of Clinical Research',
      specialty: 'Pharmacology & Drug Interactions',
      image: 'MT'
    },
    {
      name: 'Lisa Wang',
      role: 'Head of Product',
      specialty: 'UX Design & Healthcare Innovation',
      image: 'LW'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
                <HeartPulse className="w-12 h-12 text-white" />
              </div>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold font-host-grotesk mb-6 bg-gradient-to-r from-cyan-600 to-blue-800 bg-clip-text text-transparent">
              Revolutionizing Healthcare with AI
            </h1>
            <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-4xl mx-auto leading-relaxed">
              MedGuide is on a mission to democratize healthcare through intelligent technology, 
              making personalized medical insights accessible to everyone while maintaining 
              the highest standards of privacy and clinical accuracy.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-gradient-to-r from-cyan-50 to-blue-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 md:p-12 shadow-2xl border border-white/50 text-center"
          >
            <h2 className="text-4xl font-bold font-host-grotesk mb-6 text-gray-800">
              Our Mission
            </h2>
            <p className="text-xl font-schibsted-grotesk text-gray-600 leading-relaxed max-w-4xl mx-auto">
              To empower individuals with AI-driven healthcare insights that enhance medication safety, 
              improve treatment outcomes, and foster better communication between patients and healthcare providers. 
              We believe everyone deserves access to personalized, intelligent healthcare guidance.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-6 text-gray-800">
              What Makes MedGuide Special
            </h2>
            <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
              Combining cutting-edge AI technology with clinical expertise to deliver 
              unparalleled healthcare insights and personalized care recommendations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50"
              >
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center mb-6`}>
                  <feature.icon className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 font-schibsted-grotesk leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="py-16 bg-gradient-to-r from-blue-50 to-purple-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold font-host-grotesk mb-4 text-gray-800">
              Trusted by Healthcare Professionals
            </h2>
            <p className="text-lg font-schibsted-grotesk text-gray-600">
              Real numbers that demonstrate our impact on healthcare outcomes
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.1, y: -10 }}
                className="text-center bg-white/70 backdrop-blur-xl rounded-2xl p-6 shadow-xl"
              >
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
                  <stat.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold font-host-grotesk text-gray-800 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm font-schibsted-grotesk text-gray-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-6 text-gray-800">
              Meet Our Expert Team
            </h2>
            <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
              Leading healthcare professionals, AI researchers, and technology experts 
              dedicated to improving global health outcomes.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white/70 backdrop-blur-xl rounded-3xl p-6 shadow-2xl border border-white/50 text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 text-white text-xl font-bold">
                  {member.image}
                </div>
                <h3 className="text-xl font-bold font-host-grotesk text-gray-800 mb-2">
                  {member.name}
                </h3>
                <p className="text-cyan-600 font-semibold font-schibsted-grotesk mb-2">
                  {member.role}
                </p>
                <p className="text-sm text-gray-600 font-schibsted-grotesk">
                  {member.specialty}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-r from-purple-50 to-pink-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold font-host-grotesk mb-6 text-gray-800">
              Our Core Values
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4 text-center">
                Privacy First
              </h3>
              <p className="text-gray-600 font-schibsted-grotesk text-center">
                Your health data is sacred. We employ military-grade encryption and never compromise on privacy.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4 text-center">
                Excellence
              </h3>
              <p className="text-gray-600 font-schibsted-grotesk text-center">
                We strive for the highest standards in everything we do, from AI accuracy to user experience.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 shadow-xl"
            >
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold font-host-grotesk text-gray-800 mb-4 text-center">
                Innovation
              </h3>
              <p className="text-gray-600 font-schibsted-grotesk text-center">
                Continuously pushing the boundaries of what's possible in AI-powered healthcare.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl p-12 text-white shadow-2xl"
          >
            <h2 className="text-4xl font-bold font-host-grotesk mb-6">
              Ready to Transform Your Healthcare Experience?
            </h2>
            <p className="text-xl font-schibsted-grotesk mb-8 opacity-90">
              Join thousands of users who trust MedGuide for intelligent medication management 
              and personalized healthcare insights.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <button className="bg-white text-cyan-600 px-8 py-4 rounded-2xl font-semibold font-schibsted-grotesk shadow-lg hover:shadow-xl transition-all">
                Get Started Today
              </button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default About;