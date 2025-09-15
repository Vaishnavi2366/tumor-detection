import React, { useState } from 'react';
import { Upload, FileText, Brain, AlertTriangle, CheckCircle, Clock, Activity } from 'lucide-react';

interface DetectionResult {
  stage: string;
  confidence: number;
  findings: string[];
  recommendations: string[];
}

interface TumorDetectionProps {
  patients: any[];
  onSaveDetection: (detection: any) => void;
}

const TumorDetection: React.FC<TumorDetectionProps> = ({ patients, onSaveDetection }) => {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<DetectionResult | null>(null);
  const [dragActive, setDragActive] = useState(false);

  const tumorStages = [
    { stage: 'Stage I', probability: 0.25, color: 'green' },
    { stage: 'Stage II', probability: 0.35, color: 'yellow' },
    { stage: 'Stage III', probability: 0.25, color: 'orange' },
    { stage: 'Stage IV', probability: 0.15, color: 'red' }
  ];

  const simulateAnalysis = (): DetectionResult => {
    const randomStage = tumorStages[Math.floor(Math.random() * tumorStages.length)];
    const confidence = Math.random() * 0.3 + 0.7; // 70-100%
    
    const findingsMap = {
      'Stage I': ['Small localized tumor detected', 'No lymph node involvement', 'Clear margins observed'],
      'Stage II': ['Moderate tumor size', 'Limited spread to nearby tissue', 'Some lymph node involvement'],
      'Stage III': ['Large tumor mass', 'Regional lymph node involvement', 'Local tissue invasion'],
      'Stage IV': ['Extensive tumor growth', 'Distant metastases detected', 'Multiple organ involvement']
    };

    const recommendationsMap = {
      'Stage I': ['Surgical resection recommended', 'Regular follow-up monitoring', 'Consider adjuvant therapy'],
      'Stage II': ['Multidisciplinary treatment approach', 'Surgery with chemotherapy', 'Radiation therapy evaluation'],
      'Stage III': ['Aggressive treatment protocol', 'Neoadjuvant chemotherapy', 'Surgical consultation required'],
      'Stage IV': ['Palliative care consideration', 'Systemic therapy options', 'Pain management protocol']
    };

    return {
      stage: randomStage.stage,
      confidence,
      findings: findingsMap[randomStage.stage as keyof typeof findingsMap] || [],
      recommendations: recommendationsMap[randomStage.stage as keyof typeof recommendationsMap] || []
    };
  };

  const handleFileUpload = (file: File) => {
    setUploadedFile(file);
    setResult(null);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileUpload(e.dataTransfer.files[0]);
    }
  };

  const startAnalysis = async () => {
    if (!selectedPatient || !uploadedFile) return;

    setIsAnalyzing(true);
    
    // Simulate analysis delay
    setTimeout(() => {
      const analysisResult = simulateAnalysis();
      setResult(analysisResult);
      setIsAnalyzing(false);

      // Save to database
      onSaveDetection({
        patientId: selectedPatient,
        fileName: uploadedFile.name,
        stage: analysisResult.stage,
        confidence: analysisResult.confidence,
        findings: analysisResult.findings,
        recommendations: analysisResult.recommendations,
        analyzedAt: new Date().toISOString()
      });
    }, 3000);
  };

  const getStageColor = (stage: string) => {
    const colorMap = {
      'Stage I': 'text-green-600 bg-green-50 border-green-200',
      'Stage II': 'text-yellow-600 bg-yellow-50 border-yellow-200',
      'Stage III': 'text-orange-600 bg-orange-50 border-orange-200',
      'Stage IV': 'text-red-600 bg-red-50 border-red-200'
    };
    return colorMap[stage as keyof typeof colorMap] || 'text-gray-600 bg-gray-50 border-gray-200';
  };

  return (
    <div className="space-y-8">
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center space-x-3 mb-8">
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-2 rounded-lg">
            <Brain className="h-6 w-6 text-white" />
          </div>
          <h2 className="text-2xl font-bold text-gray-900">Tumor Detection Analysis</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Patient
            </label>
            <select
              value={selectedPatient}
              onChange={(e) => setSelectedPatient(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200"
            >
              <option value="">Choose a patient</option>
              {patients.map((patient) => (
                <option key={patient.id} value={patient.id}>
                  {patient.firstName} {patient.lastName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Upload Medical Scan
            </label>
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
                dragActive
                  ? 'border-purple-400 bg-purple-50'
                  : 'border-gray-300 hover:border-purple-400 hover:bg-gray-50'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              {uploadedFile ? (
                <div className="flex items-center justify-center space-x-2">
                  <FileText className="h-8 w-8 text-purple-500" />
                  <div>
                    <p className="font-medium text-gray-900">{uploadedFile.name}</p>
                    <p className="text-sm text-gray-500">
                      {(uploadedFile.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-lg font-medium text-gray-700 mb-2">
                    Drag & drop your medical scan
                  </p>
                  <p className="text-sm text-gray-500 mb-4">
                    Supports DICOM, JPEG, PNG files
                  </p>
                  <input
                    type="file"
                    onChange={(e) => e.target.files && handleFileUpload(e.target.files[0])}
                    accept=".dcm,.jpg,.jpeg,.png"
                    className="hidden"
                    id="file-upload"
                  />
                  <label
                    htmlFor="file-upload"
                    className="inline-flex items-center px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 cursor-pointer transition-colors duration-200"
                  >
                    Select File
                  </label>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-8">
          <button
            onClick={startAnalysis}
            disabled={!selectedPatient || !uploadedFile || isAnalyzing}
            className="flex items-center space-x-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:from-purple-700 hover:to-pink-700 focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isAnalyzing ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                <span>Analyzing...</span>
              </>
            ) : (
              <>
                <Activity className="h-5 w-5" />
                <span>Start Analysis</span>
              </>
            )}
          </button>
        </div>
      </div>

      {isAnalyzing && (
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
            <div>
              <h3 className="font-semibold text-blue-900">AI Analysis in Progress</h3>
              <p className="text-blue-700">Processing medical scan for tumor detection...</p>
            </div>
          </div>
          <div className="mt-4 w-full bg-blue-200 rounded-full h-2">
            <div className="bg-blue-600 h-2 rounded-full animate-pulse" style={{ width: '70%' }}></div>
          </div>
        </div>
      )}

      {result && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 p-6">
            <h3 className="text-xl font-bold text-white flex items-center space-x-2">
              <CheckCircle className="h-6 w-6" />
              <span>Analysis Complete</span>
            </h3>
            <p className="text-blue-100 mt-1">Detailed results and recommendations</p>
          </div>

          <div className="p-8 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className={`border-2 rounded-xl p-6 ${getStageColor(result.stage)}`}>
                <div className="flex items-center space-x-3 mb-2">
                  <AlertTriangle className="h-6 w-6" />
                  <h4 className="font-bold text-lg">Tumor Stage</h4>
                </div>
                <p className="text-2xl font-bold mb-2">{result.stage}</p>
                <p className="font-medium">
                  Confidence: {(result.confidence * 100).toFixed(1)}%
                </p>
              </div>

              <div className="border-2 border-gray-200 rounded-xl p-6 bg-gray-50">
                <div className="flex items-center space-x-3 mb-2">
                  <Clock className="h-6 w-6 text-gray-600" />
                  <h4 className="font-bold text-lg text-gray-900">Analysis Date</h4>
                </div>
                <p className="text-lg font-medium text-gray-800">
                  {new Date().toLocaleDateString()}
                </p>
                <p className="text-gray-600">
                  {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-4 flex items-center space-x-2">
                  <FileText className="h-5 w-5" />
                  <span>Key Findings</span>
                </h4>
                <ul className="space-y-3">
                  {result.findings.map((finding, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-blue-100 rounded-full p-1 mt-0.5">
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700">{finding}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-lg text-gray-900 mb-4 flex items-center space-x-2">
                  <CheckCircle className="h-5 w-5" />
                  <span>Recommendations</span>
                </h4>
                <ul className="space-y-3">
                  {result.recommendations.map((recommendation, index) => (
                    <li key={index} className="flex items-start space-x-3">
                      <div className="bg-green-100 rounded-full p-1 mt-0.5">
                        <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                      </div>
                      <span className="text-gray-700">{recommendation}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TumorDetection;