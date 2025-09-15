import React, { useState } from 'react';
import Header from './components/Header';
import PatientForm from './components/PatientForm';
import TumorDetection from './components/TumorDetection';
import Analytics from './components/Analytics';
import { useSupabase } from './hooks/useSupabase';
import { Loader2 } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState('patients');
  const { patients, detections, loading, addPatient, addDetection } = useSupabase();

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Loading MedDetect Pro...</p>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'patients':
        return <PatientForm onSave={addPatient} />;
      case 'detection':
        return (
          <TumorDetection
            patients={patients}
            onSaveDetection={addDetection}
          />
        );
      case 'analytics':
        return <Analytics patients={patients} detections={detections} />;
      default:
        return <PatientForm onSave={addPatient} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {renderContent()}
      </main>

      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <p className="text-gray-600">
              © 2024 MedDetect Pro. Advanced tumor detection system for medical professionals.
            </p>
            <div className="flex space-x-6">
              <button className="text-gray-500 hover:text-gray-700 transition-colors duration-200">
                Privacy Policy
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors duration-200">
                Terms of Service
              </button>
              <button className="text-gray-500 hover:text-gray-700 transition-colors duration-200">
                Support
              </button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;