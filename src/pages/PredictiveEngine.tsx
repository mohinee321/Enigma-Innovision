import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  Camera, 
  Brain, 
  AlertTriangle, 
  CheckCircle, 
  Clock,
  Pill,
  Activity,
  Shield
} from 'lucide-react';

const PredictiveEngine: React.FC = () => {
  const [uploadedFiles, setUploadedFiles] = useState<File[]>([]);
  const [analysisResults, setAnalysisResults] = useState<any>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [patientInfo, setPatientInfo] = useState({
    age: '',
    conditions: '',
    allergies: '',
    currentMedications: ''
  });

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setUploadedFiles(prev => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png'],
      'application/pdf': ['.pdf']
    },
    multiple: true
  });

  const analyzeFiles = async () => {
    setIsAnalyzing(true);
    // Simulate AI analysis
    setTimeout(() => {
      setAnalysisResults({
        medications: [
          {
            name: 'Metformin 500mg',
            purpose: 'Diabetes Type 2',
            riskLevel: 'low',
            sideEffects: ['Nausea', 'Stomach upset'],
            interactions: [],
            recommendations: 'Take with meals to reduce stomach upset'
          },
          {
            name: 'Lisinopril 10mg',
            purpose: 'Blood Pressure',
            riskLevel: 'medium',
            sideEffects: ['Dry cough', 'Dizziness'],
            interactions: ['Monitor potassium levels'],
            recommendations: 'Regular blood pressure monitoring recommended'
          }
        ],
        overallRisk: 'medium',
        criticalAlerts: [
          'Potential interaction detected between prescribed medications',
          'Age-related dosage adjustment recommended'
        ],
        recommendations: [
          'Schedule regular liver function tests',
          'Monitor blood glucose levels daily',
          'Maintain consistent medication timing'
        ]
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'from-green-400 to-emerald-500';
      case 'medium': return 'from-yellow-400 to-orange-500';
      case 'high': return 'from-red-400 to-pink-500';
      default: return 'from-gray-400 to-gray-500';
    }
  };

  const getRiskIcon = (risk: string) => {
    switch (risk) {
      case 'low': return CheckCircle;
      case 'medium': return AlertTriangle;
      case 'high': return AlertTriangle;
      default: return Shield;
    }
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
            <div className="w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-3xl flex items-center justify-center shadow-2xl">
              <Brain className="w-10 h-10 text-white" />
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-host-grotesk mb-4 bg-gradient-to-r from-cyan-600 to-blue-800 bg-clip-text text-transparent">
            Predictive Personalization Engine
          </h1>
          <p className="text-xl font-schibsted-grotesk text-gray-600 max-w-3xl mx-auto">
            Upload your prescriptions and medicine photos for comprehensive AI analysis, 
            risk assessment, and personalized healthcare recommendations.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* File Upload */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                Upload Documents & Images
              </h3>
              
              <motion.div
                {...getRootProps()}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
                  isDragActive 
                    ? 'border-cyan-400 bg-cyan-50' 
                    : 'border-gray-300 hover:border-cyan-400 hover:bg-cyan-50/50'
                }`}
              >
                <input {...getInputProps()} />
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center">
                    <Upload className="w-8 h-8 text-white" />
                  </div>
                  <div>
                    <p className="text-lg font-semibold font-schibsted-grotesk text-gray-800">
                      {isDragActive ? 'Drop files here' : 'Upload Prescriptions & Medicine Photos'}
                    </p>
                    <p className="text-sm text-gray-600 mt-2">
                      Supports PDF prescriptions and JPG/PNG medicine images
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Uploaded Files */}
              {uploadedFiles.length > 0 && (
                <div className="mt-6 space-y-3">
                  <h4 className="font-semibold text-gray-800 font-schibsted-grotesk">Uploaded Files:</h4>
                  {uploadedFiles.map((file, index) => (
                    <div key={index} className="flex items-center space-x-3 p-3 bg-cyan-50 rounded-xl">
                      {file.type.includes('image') ? (
                        <Camera className="w-5 h-5 text-cyan-600" />
                      ) : (
                        <FileText className="w-5 h-5 text-cyan-600" />
                      )}
                      <span className="text-sm font-schibsted-grotesk text-gray-700">{file.name}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Patient Information */}
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
              <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                Patient Information (Anonymous)
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Age
                  </label>
                  <input
                    type="number"
                    value={patientInfo.age}
                    onChange={(e) => setPatientInfo({...patientInfo, age: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                    placeholder="Enter age"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Current Conditions
                  </label>
                  <textarea
                    value={patientInfo.conditions}
                    onChange={(e) => setPatientInfo({...patientInfo, conditions: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                    placeholder="e.g., Diabetes, Hypertension"
                    rows={3}
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 font-schibsted-grotesk mb-2">
                    Known Allergies
                  </label>
                  <input
                    type="text"
                    value={patientInfo.allergies}
                    onChange={(e) => setPatientInfo({...patientInfo, allergies: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-cyan-400 focus:ring focus:ring-cyan-200 transition-all"
                    placeholder="e.g., Penicillin, Sulfa drugs"
                  />
                </div>
              </div>

              <motion.button
                onClick={analyzeFiles}
                disabled={uploadedFiles.length === 0 || isAnalyzing}
                whileHover={{ scale: uploadedFiles.length > 0 ? 1.05 : 1 }}
                whileTap={{ scale: uploadedFiles.length > 0 ? 0.95 : 1 }}
                className="w-full mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-semibold font-schibsted-grotesk disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all"
              >
                {isAnalyzing ? (
                  <span className="flex items-center justify-center space-x-2">
                    <Clock className="w-5 h-5 animate-spin" />
                    <span>Analyzing...</span>
                  </span>
                ) : (
                  <span className="flex items-center justify-center space-x-2">
                    <Brain className="w-5 h-5" />
                    <span>Start AI Analysis</span>
                  </span>
                )}
              </motion.button>
            </div>
          </motion.div>

          {/* Analysis Results */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {analysisResults ? (
              <>
                {/* Overall Risk Assessment */}
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
                  <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                    Risk Assessment
                  </h3>
                  
                  <div className="flex items-center space-x-4 mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-r ${getRiskColor(analysisResults.overallRisk)} rounded-2xl flex items-center justify-center`}>
                      {React.createElement(getRiskIcon(analysisResults.overallRisk), {
                        className: "w-8 h-8 text-white"
                      })}
                    </div>
                    <div>
                      <p className="text-lg font-semibold font-schibsted-grotesk text-gray-800">
                        Overall Risk Level: <span className="capitalize">{analysisResults.overallRisk}</span>
                      </p>
                      <p className="text-sm text-gray-600">Based on medication interactions and patient profile</p>
                    </div>
                  </div>

                  {/* Critical Alerts */}
                  {analysisResults.criticalAlerts.length > 0 && (
                    <div className="space-y-3">
                      <h4 className="font-semibold text-gray-800 font-schibsted-grotesk">Critical Alerts:</h4>
                      {analysisResults.criticalAlerts.map((alert: string, index: number) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: index * 0.1 }}
                          className="flex items-start space-x-3 p-3 bg-red-50 border-l-4 border-red-400 rounded-xl"
                        >
                          <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-red-700 font-schibsted-grotesk">{alert}</p>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Medication Analysis */}
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
                  <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                    Medication Analysis
                  </h3>
                  
                  <div className="space-y-4">
                    {analysisResults.medications.map((med: any, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <div className={`w-10 h-10 bg-gradient-to-r ${getRiskColor(med.riskLevel)} rounded-xl flex items-center justify-center`}>
                              <Pill className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <h4 className="font-semibold font-schibsted-grotesk text-gray-800">{med.name}</h4>
                              <p className="text-sm text-gray-600">{med.purpose}</p>
                            </div>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                            med.riskLevel === 'low' ? 'bg-green-100 text-green-800' :
                            med.riskLevel === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                            'bg-red-100 text-red-800'
                          }`}>
                            {med.riskLevel.toUpperCase()} RISK
                          </span>
                        </div>
                        
                        <div className="space-y-3 text-sm font-schibsted-grotesk">
                          <div>
                            <p className="font-medium text-gray-700">Side Effects:</p>
                            <p className="text-gray-600">{med.sideEffects.join(', ')}</p>
                          </div>
                          <div>
                            <p className="font-medium text-gray-700">Recommendations:</p>
                            <p className="text-gray-600">{med.recommendations}</p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Recommendations */}
                <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50">
                  <h3 className="text-2xl font-bold font-host-grotesk mb-6 text-gray-800">
                    AI Recommendations
                  </h3>
                  
                  <div className="space-y-3">
                    {analysisResults.recommendations.map((rec: string, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-3 p-4 bg-blue-50 rounded-xl"
                      >
                        <Activity className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-blue-700 font-schibsted-grotesk">{rec}</p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </>
            ) : (
              <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-white/50 text-center">
                <div className="w-16 h-16 bg-gradient-to-r from-gray-400 to-gray-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold font-host-grotesk text-gray-800 mb-2">
                  Ready for Analysis
                </h3>
                <p className="text-gray-600 font-schibsted-grotesk">
                  Upload your prescriptions and medical information to get started with AI-powered analysis.
                </p>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default PredictiveEngine;