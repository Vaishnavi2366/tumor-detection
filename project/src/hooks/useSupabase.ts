import { useState, useEffect } from 'react';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://your-project.supabase.co';
const supabaseKey = 'your-anon-key';
const supabase = createClient(supabaseUrl, supabaseKey);

export const useSupabase = () => {
  const [patients, setPatients] = useState<any[]>([]);
  const [detections, setDetections] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Mock data for demonstration
  const mockPatients = [
    {
      id: '1',
      firstName: 'John',
      lastName: 'Doe',
      dateOfBirth: '1980-05-15',
      gender: 'male',
      phone: '+1-555-0123',
      email: 'john.doe@email.com',
      address: '123 Main St, Anytown, USA',
      medicalHistory: 'No significant medical history',
      createdAt: '2024-01-15T10:30:00Z'
    },
    {
      id: '2',
      firstName: 'Jane',
      lastName: 'Smith',
      dateOfBirth: '1975-09-22',
      gender: 'female',
      phone: '+1-555-0124',
      email: 'jane.smith@email.com',
      address: '456 Oak Ave, Somewhere, USA',
      medicalHistory: 'Hypertension, managed with medication',
      createdAt: '2024-01-16T14:20:00Z'
    }
  ];

  const mockDetections = [
    {
      id: '1',
      patientId: '1',
      fileName: 'chest_scan_001.dcm',
      stage: 'Stage II',
      confidence: 0.87,
      findings: ['Moderate tumor size', 'Limited spread to nearby tissue'],
      recommendations: ['Multidisciplinary treatment approach', 'Surgery with chemotherapy'],
      analyzedAt: '2024-01-15T11:00:00Z'
    },
    {
      id: '2',
      patientId: '2',
      fileName: 'brain_mri_002.dcm',
      stage: 'Stage I',
      confidence: 0.92,
      findings: ['Small localized tumor detected', 'No lymph node involvement'],
      recommendations: ['Surgical resection recommended', 'Regular follow-up monitoring'],
      analyzedAt: '2024-01-16T15:30:00Z'
    }
  ];

  useEffect(() => {
    // Simulate loading and use mock data
    setTimeout(() => {
      setPatients(mockPatients);
      setDetections(mockDetections);
      setLoading(false);
    }, 1000);
  }, []);

  const addPatient = async (patient: any) => {
    const newPatient = {
      ...patient,
      id: (patients.length + 1).toString(),
      createdAt: new Date().toISOString()
    };
    setPatients(prev => [...prev, newPatient]);
    return newPatient;
  };

  const addDetection = async (detection: any) => {
    const newDetection = {
      ...detection,
      id: (detections.length + 1).toString()
    };
    setDetections(prev => [...prev, newDetection]);
    return newDetection;
  };

  return {
    patients,
    detections,
    loading,
    addPatient,
    addDetection
  };
};