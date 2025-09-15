import React, { useEffect, useRef } from 'react';
import { BarChart3, TrendingUp, Users, Activity, PieChart } from 'lucide-react';

interface AnalyticsProps {
  patients: any[];
  detections: any[];
}

const Analytics: React.FC<AnalyticsProps> = ({ patients, detections }) => {
  const chartRef = useRef<HTMLCanvasElement>(null);
  const pieChartRef = useRef<HTMLCanvasElement>(null);

  const stageData = detections.reduce((acc, detection) => {
    acc[detection.stage] = (acc[detection.stage] || 0) + 1;
    return acc;
  }, {});

  const stages = ['Stage I', 'Stage II', 'Stage III', 'Stage IV'];
  const stageColors = {
    'Stage I': '#10B981',
    'Stage II': '#F59E0B',
    'Stage III': '#F97316',
    'Stage IV': '#EF4444'
  };

  useEffect(() => {
    if (chartRef.current && detections.length > 0) {
      const ctx = chartRef.current.getContext('2d');
      if (!ctx) return;

      // Clear canvas
      ctx.clearRect(0, 0, chartRef.current.width, chartRef.current.height);

      // Bar chart dimensions
      const chartWidth = chartRef.current.width - 80;
      const chartHeight = chartRef.current.height - 80;
      const barWidth = chartWidth / stages.length - 20;
      const maxValue = Math.max(...Object.values(stageData)) as number;

      // Draw bars
      stages.forEach((stage, index) => {
        const count = stageData[stage] || 0;
        const barHeight = (count / maxValue) * chartHeight;
        const x = 60 + index * (barWidth + 20);
        const y = chartHeight + 40 - barHeight;

        // Bar
        ctx.fillStyle = stageColors[stage as keyof typeof stageColors];
        ctx.fillRect(x, y, barWidth, barHeight);

        // Labels
        ctx.fillStyle = '#374151';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(stage, x + barWidth / 2, chartHeight + 60);
        ctx.fillText(count.toString(), x + barWidth / 2, y - 10);
      });

      // Y-axis
      ctx.strokeStyle = '#D1D5DB';
      ctx.beginPath();
      ctx.moveTo(50, 40);
      ctx.lineTo(50, chartHeight + 40);
      ctx.stroke();

      // X-axis
      ctx.beginPath();
      ctx.moveTo(50, chartHeight + 40);
      ctx.lineTo(chartWidth + 50, chartHeight + 40);
      ctx.stroke();
    }
  }, [detections, stageData]);

  useEffect(() => {
    if (pieChartRef.current && detections.length > 0) {
      const ctx = pieChartRef.current.getContext('2d');
      if (!ctx) return;

      ctx.clearRect(0, 0, pieChartRef.current.width, pieChartRef.current.height);

      const centerX = pieChartRef.current.width / 2;
      const centerY = pieChartRef.current.height / 2;
      const radius = Math.min(centerX, centerY) - 60;

      let currentAngle = -Math.PI / 2;
      const total = detections.length;

      stages.forEach((stage) => {
        const count = stageData[stage] || 0;
        if (count === 0) return;

        const sliceAngle = (count / total) * 2 * Math.PI;

        // Draw slice
        ctx.beginPath();
        ctx.moveTo(centerX, centerY);
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.closePath();
        ctx.fillStyle = stageColors[stage as keyof typeof stageColors];
        ctx.fill();

        // Draw label
        const labelAngle = currentAngle + sliceAngle / 2;
        const labelX = centerX + Math.cos(labelAngle) * (radius + 30);
        const labelY = centerY + Math.sin(labelAngle) * (radius + 30);

        ctx.fillStyle = '#374151';
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(`${stage}: ${count}`, labelX, labelY);

        currentAngle += sliceAngle;
      });
    }
  }, [detections, stageData]);

  const totalPatients = patients.length;
  const totalDetections = detections.length;
  const avgConfidence = detections.length > 0 
    ? (detections.reduce((sum, d) => sum + d.confidence, 0) / detections.length * 100).toFixed(1)
    : 0;

  const recentActivity = detections
    .sort((a, b) => new Date(b.analyzedAt).getTime() - new Date(a.analyzedAt).getTime())
    .slice(0, 5);

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm">Total Patients</p>
              <p className="text-3xl font-bold">{totalPatients}</p>
            </div>
            <Users className="h-8 w-8 text-blue-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-100 text-sm">Total Detections</p>
              <p className="text-3xl font-bold">{totalDetections}</p>
            </div>
            <Activity className="h-8 w-8 text-green-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm">Avg Confidence</p>
              <p className="text-3xl font-bold">{avgConfidence}%</p>
            </div>
            <TrendingUp className="h-8 w-8 text-purple-200" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 text-sm">High Risk Cases</p>
              <p className="text-3xl font-bold">{stageData['Stage IV'] || 0}</p>
            </div>
            <BarChart3 className="h-8 w-8 text-orange-200" />
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-blue-500 to-purple-500 p-2 rounded-lg">
              <BarChart3 className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Stage Distribution</h3>
          </div>
          <canvas
            ref={chartRef}
            width={400}
            height={300}
            className="w-full h-auto border border-gray-100 rounded-lg"
          />
        </div>

        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
          <div className="flex items-center space-x-3 mb-6">
            <div className="bg-gradient-to-r from-green-500 to-teal-500 p-2 rounded-lg">
              <PieChart className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gray-900">Stage Proportion</h3>
          </div>
          <canvas
            ref={pieChartRef}
            width={400}
            height={300}
            className="w-full h-auto border border-gray-100 rounded-lg"
          />
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 p-2 rounded-lg">
            <Activity className="h-5 w-5 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900">Recent Detections</h3>
        </div>

        {recentActivity.length > 0 ? (
          <div className="space-y-4">
            {recentActivity.map((detection, index) => {
              const patient = patients.find(p => p.id === detection.patientId);
              return (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-100">
                  <div className="flex items-center space-x-4">
                    <div className={`w-3 h-3 rounded-full ${
                      detection.stage === 'Stage I' ? 'bg-green-500' :
                      detection.stage === 'Stage II' ? 'bg-yellow-500' :
                      detection.stage === 'Stage III' ? 'bg-orange-500' : 'bg-red-500'
                    }`}></div>
                    <div>
                      <p className="font-semibold text-gray-900">
                        {patient ? `${patient.firstName} ${patient.lastName}` : 'Unknown Patient'}
                      </p>
                      <p className="text-sm text-gray-600">{detection.fileName}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">{detection.stage}</p>
                    <p className="text-sm text-gray-600">
                      {(detection.confidence * 100).toFixed(1)}% confidence
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <Activity className="h-12 w-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No detections yet</p>
            <p className="text-gray-400">Start analyzing patient scans to see activity here</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Analytics;