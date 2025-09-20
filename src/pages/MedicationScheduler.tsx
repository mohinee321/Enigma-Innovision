import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Pill, 
  Plus, 
  Bell, 
  CheckCircle, 
  AlertCircle,
  Trash2,
  Edit3,
  Smartphone
} from 'lucide-react';
import { format, addDays, startOfWeek } from 'date-fns';

const MedicationScheduler: React.FC = () => {
  const [medications, setMedications] = useState([
    {
      id: 1,
      name: 'Metformin 500mg',
      dosage: '1 tablet',
      frequency: 'Twice daily',
      times: ['08:00', '20:00'],
      color: 'from-blue-500 to-cyan-600',
      taken: [true, false]
    },
    {
      id: 2,
      name: 'Lisinopril 10mg',
      dosage: '1 tablet',
      frequency: 'Once daily',
      times: ['09:00'],
      color: 'from-green-500 to-emerald-600',
      taken: [true]
    },
    {
      id: 3,
      name: 'Vitamin D3',
      dosage: '1000 IU',
      frequency: 'Once daily',
      times: ['19:00'],
      color: 'from-yellow-500 to-orange-600',
      taken: [false]
    }
  ]);

  const [newMedication, setNewMedication] = useState({
    name: '',
    dosage: '',
    frequency: 'once',
    times: [''],
    reminders: true
  });

  const [selectedDate, setSelectedDate] = useState(new Date());
  const [timezone, setTimezone] = useState('America/New_York');

  const weekDays = Array.from({ length: 7 }, (_, i) => 
    addDays(startOfWeek(selectedDate), i)
  );

  const addMedication = () => {
    if (newMedication.name && newMedication.dosage && newMedication.times[0]) {
      const colors = [
        'from-purple-500 to-pink-600',
        'from-indigo-500 to-blue-600',
        'from-teal-500 to-cyan-600',
        'from-red-500 to-pink-600'
      ];
      
      setMedications([...medications, {
        id: Date.now(),
        name: newMedication.name,
        dosage: newMedication.dosage,
        frequency: `${newMedication.frequency} daily`,
        times: newMedication.times.filter(time => time),
        color: colors[Math.floor(Math.random() * colors.length)],
        taken: new Array(newMedication.times.filter(time => time).length).fill(false)
      }]);
      
      setNewMedication({
        name: '',
        dosage: '',
        frequency: 'once',
        times: [''],
        reminders: true
      });
    }
  };

  const toggleMedicationTaken = (medId: number, timeIndex: number) => {
    setMedications(medications.map(med => 
      med.id === medId 
        ? { ...med, taken: med.taken.map((t, i) => i === timeIndex ? !t : t) }
        : med
    ));
  };

  const deleteMedication = (medId: number) => {
    setMedications(medications.filter(med => med.id !== medId));
  };

  const getTodaysSchedule = () => {
    const schedule: any[] = [];
    medications.forEach(med => {
      med.times.forEach((time, index) => {
        schedule.push({
          ...med,
          time,
          timeIndex: index,
          taken: med.taken[index]
        });
      });
    });
    return schedule.sort((a, b) => a.time.localeCompare(b.time));
  };

  const completedToday = getTodaysSchedule().filter(item => item.taken).length;
  const totalToday = getTodaysSchedule().length;
  const completionRate = totalToday > 0 ? (completedToday / totalToday) * 100 : 0;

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
            <div className="w-20 h-20 bg-gradient-to-r from-purple-500 to-pink-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Calendar className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-4 bg-gradient-to-r from-purple-600 to-pink-800 bg-clip-text text-transparent">
            Smart Medication Scheduler
          </h1>
          <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
            Never miss your medications again with intelligent scheduling, timezone-aware reminders, 
            and personalized medication management.
          </p>
        </motion.div>

        {/* Today's Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-8"
        >
          <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold font-host-grotesk text-gray-800">
                  Today's Progress
                </h2>
                <p className="text-lg font-schibsted-grotesk text-gray-600">
                  {format(new Date(), 'EEEE, MMMM do, yyyy')}
                </p>
              </div>
              <div className="text-right">
                <div className="text-4xl font-bold font-host-grotesk text-purple-600">
                  {Math.round(completionRate)}%
                </div>
                <div className="text-sm text-gray-600 font-schibsted-grotesk">
                  {completedToday} of {totalToday} taken
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="w-full bg-gray-200 rounded-full h-4 mb-6">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${completionRate}%` }}
                transition={{ duration: 1, delay: 0.5 }}
                className="bg-gradient-to-r from-purple-500 to-pink-600 h-4 rounded-full"
              />
            </div>

            {/* Today's Schedule */}
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {getTodaysSchedule().map((item, index) => (
                <motion.div
                  key={`${item.id}-${item.timeIndex}`}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`p-4 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                    item.taken 
                      ? 'bg-green-50 border-green-200' 
                      : 'bg-white border-gray-200 hover:border-purple-300'
                  }`}
                  onClick={() => toggleMedicationTaken(item.id, item.timeIndex)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <div className={`w-8 h-8 bg-gradient-to-r ${item.color} rounded-lg flex items-center justify-center`}>
                        <Pill className="w-4 h-4 text-white" />
                      </div>
                      <span className="font-medium font-schibsted-grotesk text-gray-800">
                        {item.time}
                      </span>
                    </div>
                    {item.taken ? (
                      <CheckCircle className="w-6 h-6 text-green-500" />
                    ) : (
                      <Clock className="w-6 h-6 text-gray-400" />
                    )}
                  </div>
                  <h4 className="font-semibold text-gray-800 font-schibsted-grotesk">{item.name}</h4>
                  <p className="text-sm text-gray-600">{item.dosage}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Medication Management */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Current Medications */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Pill className="w-6 h-6 text-purple-600" />
                <span>Current Medications</span>
              </h3>
              
              <div className="space-y-4">
                {medications.map((med, index) => (
                  <motion.div
                    key={med.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="p-4 bg-gray-50 rounded-2xl hover:bg-gray-100 transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className={`w-12 h-12 bg-gradient-to-r ${med.color} rounded-xl flex items-center justify-center`}>
                          <Pill className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h4 className="font-semibold font-schibsted-grotesk text-gray-800">{med.name}</h4>
                          <p className="text-sm text-gray-600">{med.dosage} • {med.frequency}</p>
                          <p className="text-xs text-gray-500">Times: {med.times.join(', ')}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          className="p-2 bg-blue-100 hover:bg-blue-200 rounded-xl transition-colors"
                        >
                          <Edit3 className="w-4 h-4 text-blue-600" />
                        </motion.button>
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={() => deleteMedication(med.id)}
                          className="p-2 bg-red-100 hover:bg-red-200 rounded-xl transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-red-600" />
                        </motion.button>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Add New Medication */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Plus className="w-6 h-6 text-green-600" />
                <span>Add New Medication</span>
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Medication Name
                  </label>
                  <input
                    type="text"
                    value={newMedication.name}
                    onChange={(e) => setNewMedication({...newMedication, name: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-200 transition-all"
                    placeholder="e.g., Aspirin 81mg"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Dosage
                  </label>
                  <input
                    type="text"
                    value={newMedication.dosage}
                    onChange={(e) => setNewMedication({...newMedication, dosage: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-200 transition-all"
                    placeholder="e.g., 1 tablet"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Frequency
                  </label>
                  <select
                    value={newMedication.frequency}
                    onChange={(e) => setNewMedication({...newMedication, frequency: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-200 transition-all"
                  >
                    <option value="once">Once daily</option>
                    <option value="twice">Twice daily</option>
                    <option value="three">Three times daily</option>
                    <option value="four">Four times daily</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Time
                  </label>
                  <input
                    type="time"
                    value={newMedication.times[0]}
                    onChange={(e) => setNewMedication({...newMedication, times: [e.target.value]})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring focus:ring-purple-200 transition-all"
                  />
                </div>
                
                <motion.button
                  onClick={addMedication}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-600 text-white py-3 rounded-2xl font-semibold font-schibsted-grotesk shadow-lg hover:shadow-xl transition-all"
                >
                  Add Medication
                </motion.button>
              </div>
            </div>
          </motion.div>

          {/* Settings & Reminders */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Reminder Settings */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Bell className="w-6 h-6 text-orange-600" />
                <span>Reminder Settings</span>
              </h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Timezone
                  </label>
                  <select
                    value={timezone}
                    onChange={(e) => setTimezone(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-orange-400 focus:ring focus:ring-orange-200 transition-all"
                  >
                    <option value="America/New_York">Eastern Time (ET)</option>
                    <option value="America/Chicago">Central Time (CT)</option>
                    <option value="America/Denver">Mountain Time (MT)</option>
                    <option value="America/Los_Angeles">Pacific Time (PT)</option>
                    <option value="UTC">UTC</option>
                  </select>
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl">
                    <div>
                      <h4 className="font-semibold text-orange-800 font-schibsted-grotesk">Push Notifications</h4>
                      <p className="text-sm text-orange-600">Receive alerts on your device</p>
                    </div>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="w-14 h-8 bg-orange-500 rounded-full flex items-center px-1 cursor-pointer"
                    >
                      <div className="w-6 h-6 bg-white rounded-full shadow-md transform translate-x-6" />
                    </motion.div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-xl">
                    <div>
                      <h4 className="font-semibold text-blue-800 font-schibsted-grotesk">Email Reminders</h4>
                      <p className="text-sm text-blue-600">Daily medication summary</p>
                    </div>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="w-14 h-8 bg-blue-500 rounded-full flex items-center px-1 cursor-pointer"
                    >
                      <div className="w-6 h-6 bg-white rounded-full shadow-md transform translate-x-6" />
                    </motion.div>
                  </div>
                  
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl">
                    <div>
                      <h4 className="font-semibold text-green-800 font-schibsted-grotesk">SMS Alerts</h4>
                      <p className="text-sm text-green-600">Text message reminders</p>
                    </div>
                    <motion.div
                      whileTap={{ scale: 0.9 }}
                      className="w-14 h-8 bg-gray-300 rounded-full flex items-center px-1 cursor-pointer"
                    >
                      <div className="w-6 h-6 bg-white rounded-full shadow-md" />
                    </motion.div>
                  </div>
                </div>
              </div>
            </div>

            {/* Weekly Calendar */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Calendar className="w-6 h-6 text-indigo-600" />
                <span>Weekly Overview</span>
              </h3>
              
              <div className="grid grid-cols-7 gap-2 mb-4">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="text-center text-sm font-semibold text-gray-600 font-schibsted-grotesk">
                    {day}
                  </div>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-2">
                {weekDays.map((day, index) => (
                  <motion.div
                    key={day.toISOString()}
                    whileHover={{ scale: 1.05 }}
                    className={`p-3 rounded-xl text-center cursor-pointer transition-all ${
                      format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
                        ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white'
                        : 'bg-gray-100 hover:bg-indigo-50 text-gray-800'
                    }`}
                  >
                    <div className="font-semibold font-schibsted-grotesk">{format(day, 'd')}</div>
                    <div className="flex justify-center mt-1 space-x-1">
                      {medications.slice(0, 3).map((med, medIndex) => (
                        <div
                          key={medIndex}
                          className={`w-2 h-2 rounded-full ${
                            format(day, 'yyyy-MM-dd') === format(new Date(), 'yyyy-MM-dd')
                              ? 'bg-white/70'
                              : `bg-gradient-to-r ${med.color.replace('from-', 'bg-')}`
                          }`}
                        />
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800 flex items-center space-x-3">
                <Smartphone className="w-6 h-6 text-cyan-600" />
                <span>Quick Actions</span>
              </h3>
              
              <div className="grid grid-cols-2 gap-4">
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex flex-col items-center p-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <CheckCircle className="w-8 h-8 mb-2" />
                  <span className="font-semibold font-schibsted-grotesk">Mark All Taken</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex flex-col items-center p-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Bell className="w-8 h-8 mb-2" />
                  <span className="font-semibold font-schibsted-grotesk">Snooze All</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex flex-col items-center p-4 bg-gradient-to-r from-purple-500 to-pink-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <Calendar className="w-8 h-8 mb-2" />
                  <span className="font-semibold font-schibsted-grotesk">View History</span>
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.02, y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  className="flex flex-col items-center p-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl shadow-lg hover:shadow-xl transition-all"
                >
                  <AlertCircle className="w-8 h-8 mb-2" />
                  <span className="font-semibold font-schibsted-grotesk">Emergency Info</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default MedicationScheduler;