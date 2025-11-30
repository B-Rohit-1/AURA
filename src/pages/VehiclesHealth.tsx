// src/pages/VehiclesHealth.tsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { vehicles } from '../mock';
import DataTable from '../components/DataTable';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { format } from 'date-fns';

const VehiclesHealth: React.FC = () => {
  const [selectedVehicle, setSelectedVehicle] = useState<string | null>(null);
  // Mock vehicle health history data
  const vehicleHealthHistory = [
    { date: '2025-11-01', health: 92, battery: 95, motor: 90, brakes: 94 },
    { date: '2025-11-08', health: 89, battery: 92, motor: 88, brakes: 91 },
    { date: '2025-11-15', health: 85, battery: 88, motor: 84, brakes: 89 },
    { date: '2025-11-22', health: 82, battery: 85, motor: 80, brakes: 86 },
    { date: '2025-11-29', health: 78, battery: 80, motor: 75, brakes: 82 },
  ];

  const columns = [
    { 
      header: 'VIN', 
      accessor: 'vin',
      cell: (value: string) => (
        <button 
          onClick={() => setSelectedVehicle(value)}
          className="text-primary hover:underline"
        >
          {value}
        </button>
      )
    },
    { header: 'Customer', accessor: 'customer' },
    { header: 'OEM', accessor: 'oem' },
    { header: 'Model', accessor: 'model' },
    { 
      header: 'Health Score', 
      accessor: 'anomalyScore',
      cell: (value: number) => (
        <div className="flex items-center">
          <div 
            className={`h-2.5 w-2.5 rounded-full mr-2 ${
              value > 70 ? 'bg-red-500' : value > 40 ? 'bg-yellow-500' : 'bg-green-500'
            }`}
          />
          {value}%
        </div>
      )
    },
    { header: 'Predicted Issue', accessor: 'predictedFailure' },
    { 
      header: 'Status', 
      accessor: 'status',
      cell: (value: string) => (
        <span className={`px-2 py-1 text-xs rounded-full ${
          value === 'Service Needed' ? 'bg-red-100 text-red-800' : 
          value === 'Watch' ? 'bg-yellow-100 text-yellow-800' : 
          'bg-green-100 text-green-800'
        }`}>
          {value}
        </span>
      )
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Vehicle Health Monitoring</h2>
        <div className="flex space-x-2">
          <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">
            Export Report
          </button>
          <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700">
            Add Vehicle
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">Vehicle Health Overview</h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={vehicleHealthHistory}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => format(new Date(date), 'MMM d')} />
                <YAxis domain={[0, 100]} />
                <Tooltip labelFormatter={(date) => format(new Date(date), 'MMMM d, yyyy')} formatter={(value) => [`${value}%`, 'Health Score']} />
                <Legend />
                <Line type="monotone" dataKey="health" name="Overall Health" stroke="#3b82f6" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="battery" name="Battery Health" stroke="#10b981" strokeWidth={1.5} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="motor" name="Motor Health" stroke="#f59e0b" strokeWidth={1.5} strokeDasharray="5 5" />
                <Line type="monotone" dataKey="brakes" name="Brakes Health" stroke="#ef4444" strokeWidth={1.5} strokeDasharray="5 5" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-white rounded-xl shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">Vehicle Status</h3>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Vehicles in Service</span>
                <span className="text-2xl font-bold text-blue-600">12</span>
              </div>
              <div className="h-2 bg-blue-200 rounded-full mt-2">
                <div className="h-full bg-blue-600 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Healthy Vehicles</span>
                <span className="text-2xl font-bold text-green-600">84%</span>
              </div>
              <div className="h-2 bg-green-200 rounded-full mt-2">
                <div className="h-full bg-green-600 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>
            <div className="p-4 bg-yellow-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Requires Attention</span>
                <span className="text-2xl font-bold text-yellow-600">8</span>
              </div>
            </div>
            <div className="p-4 bg-red-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Critical Issues</span>
                <span className="text-2xl font-bold text-red-600">3</span>
              </div>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="font-medium">Average Health Score</span>
                <span className="text-2xl font-bold text-gray-700">87%</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-white rounded-xl shadow-card overflow-hidden">
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Vehicle Health Details</h3>
          <DataTable columns={columns} data={vehicles} searchPlaceholder="Search vehicles..." defaultSort={{ column: 'anomalyScore', direction: 'desc' }} />
        </div>
      </div>
      {selectedVehicle && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Vehicle Details</h3>
              <button onClick={() => setSelectedVehicle(null)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            {/* ...details modal content... */}
          </div>
        </div>
      )}
    </div>
  );
};

export default VehiclesHealth;