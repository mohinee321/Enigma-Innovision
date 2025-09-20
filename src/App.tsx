import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import PredictiveEngine from './pages/PredictiveEngine';
import CareCircle from './pages/CareCircle';
import MedicationScheduler from './pages/MedicationScheduler';
import About from './pages/About';
import Contact from './pages/Contact';
import Footer from './components/Footer';
import FloatingPills from './components/FloatingPills';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-white via-cyan-50 to-blue-50 relative overflow-x-hidden">
        <FloatingPills />
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/predictive-engine" element={<PredictiveEngine />} />
          <Route path="/care-circle" element={<CareCircle />} />
          <Route path="/medication-scheduler" element={<MedicationScheduler />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;