import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Share2, 
  Mail, 
  MessageCircle, 
  UserPlus, 
  Download, 
  FileText,
  Shield,
  Eye,
  Settings
} from 'lucide-react';

const CareCircle: React.FC = () => {
  const [careMembers, setCareMembers] = useState([
    { id: 1, name: 'Dr. Sarah Johnson', role: 'Primary Physician', email: 'dr.johnson@medcenter.com', avatar: 'SJ' },
    { id: 2, name: 'Mom', role: 'Family Caregiver', email: 'mom@family.com', avatar: 'M' },
    { id: 3, name: 'John Smith', role: 'Emergency Contact', email: 'john@smith.com', avatar: 'JS' },
  ]);

  const [newMember, setNewMember] = useState({ name: '', email: '', role: '' });
  const [shareData, setShareData] = useState({
    analysisReport: true,
    medicationSchedule: true,
    riskAlerts: true,
    recommendations: true
  });

  const addMember = () => {
    if (newMember.name && newMember.email) {
      const avatar = newMember.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
      setCareMembers([...careMembers, {
        id: Date.now(),
        name: newMember.name,
        role: newMember.role || 'Care Member',
        email: newMember.email,
        avatar
      }]);
      setNewMember({ name: '', email: '', role: '' });
    }
  };

  const shareViaEmail = (member: any) => {
    const subject = 'MedGuide Health Analysis Report';
    const body = `Dear ${member.name},\n\nI'm sharing my latest health analysis and medication information with you through MedGuide.\n\nBest regards`;
    window.open(`mailto:${member.email}?subject=${subject}&body=${encodeURIComponent(body)}`);
  };

  const shareViaWhatsApp = (member: any) => {
    const message = `Hi ${member.name}, I'm sharing my health analysis from MedGuide with you. This includes my medication schedule and important health recommendations.`;
    window.open(`https://wa.me/?text=${encodeURIComponent(message)}`);
  };

  const exportToPDF = () => {
    // Simulate PDF generation
    const link = document.createElement('a');
    link.href = '#';
    link.download = 'medguide-health-report.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center mb-6">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Users className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-4 bg-gradient-to-r from-blue-600 to-purple-800 bg-clip-text text-transparent">
            Care Circle
          </h1>
          <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
            Securely share your health analysis and medication information with family, 
            caregivers, and healthcare providers to enhance your care coordination.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Care Circle Management */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Current Members */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Users className="w-6 h-6 text-blue-600" />
                <span>Care Circle Members</span>
              </h3>
              
              <div className="space-y-4">
                {careMembers.map((member, index) => (
                  <motion.div
                    key={member.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl hover:bg-blue-50 transition-all"
                  >
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                        {member.avatar}
                      </div>
                      <div>
                        <h4 className="font-semibold font-schibsted-grotesk text-gray-800">{member.name}</h4>
                        <p className="text-sm text-gray-600">{member.role}</p>
                        <p className="text-xs text-gray-500">{member.email}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => shareViaEmail(member)}
                        className="p-2 bg-blue-100 hover:bg-blue-200 rounded-xl transition-colors"
                      >
                        <Mail className="w-4 h-4 text-blue-600" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => shareViaWhatsApp(member)}
                        className="p-2 bg-green-100 hover:bg-green-200 rounded-xl transition-colors"
                      >
                        <MessageCircle className="w-4 h-4 text-green-600" />
                      </motion.button>
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        className="p-2 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                      >
                        <Settings className="w-4 h-4 text-gray-600" />
                      </motion.button>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Add New Member */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <UserPlus className="w-6 h-6 text-green-600" />
                <span>Add Care Member</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    value={newMember.name}
                    onChange={(e) => setNewMember({...newMember, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring focus:ring-blue-200 transition-all"
                    placeholder="Enter full name"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={newMember.email}
                    onChange={(e) => setNewMember({...newMember, email: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring focus:ring-blue-200 transition-all"
                    placeholder="Enter email address"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Role
                  </label>
                  <select
                    value={newMember.role}
                    onChange={(e) => setNewMember({...newMember, role: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-blue-400 focus:ring focus:ring-blue-200 transition-all"
                  >
                    <option value="">Select role</option>
                    <option value="Family Caregiver">Family Caregiver</option>
                    <option value="Healthcare Provider">Healthcare Provider</option>
                    <option value="Emergency Contact">Emergency Contact</option>
                    <option value="Friend">Friend</option>
                  </select>
                </div>
                
                <motion.button
                  onClick={addMember}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 rounded-2xl font-semibold font-schibsted-grotesk shadow-lg hover:shadow-xl transition-all"
                >
                  Add to Care Circle
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Sharing Options */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Data Sharing Settings */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Share2 className="w-6 h-6 text-purple-600" />
                <span>Sharing Preferences</span>
              </h3>
              
              <div className="space-y-4">
                {Object.entries(shareData).map(([key, value]) => (
                  <div key={key} className="flex items-center justify-between p-4 bg-purple-50/50 rounded-xl">
                    <div>
                      <h4 className="font-semibold font-schibsted-grotesk text-gray-800 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </h4>
                      <p className="text-sm text-gray-600">
                        {key === 'analysisReport' && 'Complete AI analysis and medication insights'}
                        {key === 'medicationSchedule' && 'Daily medication schedule and reminders'}
                        {key === 'riskAlerts' && 'Important risk alerts and warnings'}
                        {key === 'recommendations' && 'Personalized health recommendations'}
                      </p>
                    </div>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setShareData({...shareData, [key]: !value})}
                      className={`w-14 h-8 rounded-full transition-all duration-300 ${
                        value ? 'bg-purple-500' : 'bg-gray-300'
                      }`}
                    >
                      <motion.div
                        animate={{ x: value ? 24 : 4 }}
                        className="w-6 h-6 bg-white rounded-full shadow-md"
                      />
                    </motion.button>
                  </div>
                ))}
              </div>
            </div>

            {/* Export & Share Actions */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Download className="w-6 h-6 text-cyan-600" />
                <span>Export & Share</span>
              </h3>
              
              <div className="space-y-4">
                <motion.button
                  onClick={exportToPDF}
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <FileText className="w-5 h-5" />
                  <span>Generate PDF Report</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Share via WhatsApp</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full flex items-center justify-center space-x-3 bg-gradient-to-r from-blue-500 to-indigo-600 text-white py-4 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all"
                >
                  <Mail className="w-5 h-5" />
                  <span>Send via Email</span>
                </motion.button>
              </div>
            </div>

            {/* Privacy & Security */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Shield className="w-6 h-6 text-green-600" />
                <span>Privacy & Security</span>
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-xl">
                  <Shield className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-green-800 font-schibsted-grotesk">End-to-End Encryption</h4>
                    <p className="text-sm text-green-700">All shared data is encrypted and secure</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl">
                  <Eye className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-blue-800 font-schibsted-grotesk">Access Control</h4>
                    <p className="text-sm text-blue-700">You control what each member can see</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-xl">
                  <Settings className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-purple-800 font-schibsted-grotesk">Revoke Access</h4>
                    <p className="text-sm text-purple-700">Remove members anytime instantly</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default CareCircle;