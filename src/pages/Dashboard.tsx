import React, { useContext } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { UserContext } from '../App';
import KpiCard from '../components/KpiCard';
import { agents } from '../mock/mockAgents';
import { vehicles } from '../mock/mockVehicles';
import { appointments } from '../mock/mockAppointments';
import { calls } from '../mock/mockCalls';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

const Dashboard: React.FC = () => {
  const { role } = useContext(UserContext);

  // Filter data based on role
  const filteredVehicles = vehicles.slice(0, role === 'Service Center Manager' ? 5 : 3);
  const filteredAppointments = appointments.filter(a => 
    role === 'Customer Support' ? a.status === 'Pending' : true
  ).slice(0, 5);

  // Data for charts
  const agentPerformance = agents.map(agent => ({
    name: agent.name.split(' ')[0],
    response: agent.avgResponseMs,
    messages: agent.msgPerHour / 10, // Scale down for better visualization
  }));

  const vehicleHealth = [
    { name: 'Critical', value: vehicles.filter(v => v.priority === 'High').length },
    { name: 'Warning', value: vehicles.filter(v => v.priority === 'Medium').length },
    { name: 'Normal', value: vehicles.filter(v => v.priority === 'Low').length },
  ];

  const appointmentStatus = [
    { name: 'Booked', value: appointments.filter(a => a.status === 'Booked').length },
    { name: 'Pending', value: appointments.filter(a => a.status === 'Pending').length },
  ];

  // Calculate KPIs
  const kpiData = [
    { title: 'Active Vehicles', value: vehicles.length, change: '+5%', trend: 'up' },
    { title: 'Open Appointments', value: appointments.length, change: '+12%', trend: 'up' },
    { title: 'Agent Response Time', value: `${Math.round(agents.reduce((a, b) => a + b.avgResponseMs, 0) / agents.length)}ms`, change: '-8%', trend: 'down' },
    { title: 'Customer Satisfaction', value: '92%', change: '+3%', trend: 'up' },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpiData.map((kpi, index) => (
          <KpiCard 
            key={index}
            title={kpi.title}
            value={kpi.value}
            change={kpi.change}
            trend={kpi.trend as 'up' | 'down'}
          />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card p-4">
          <h3 className="text-lg font-semibold mb-4">Agent Performance</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={agentPerformance}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" orientation="left" stroke="#0088FE" />
                <YAxis yAxisId="right" orientation="right" stroke="#00C49F" />
                <Tooltip />
                <Legend />
                <Bar yAxisId="left" dataKey="response" name="Avg. Response (ms)" fill="#0088FE" />
                <Bar yAxisId="right" dataKey="messages" name="Messages/Hour (x10)" fill="#00C49F" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-4">
          <h3 className="text-lg font-semibold mb-4">Vehicle Health Overview</h3>
          <div className="h-64 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={vehicleHealth}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {vehicleHealth.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-card p-4">
          <h3 className="text-lg font-semibold mb-4">Recent Appointments</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Customer</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Vehicle</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Scheduled</th>
                  <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredAppointments.map((appt, idx) => (
                  <tr key={idx} className="hover:bg-gray-50">
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-900">{appt.customer}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">{appt.vehicleId}</td>
                    <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                      {new Date(appt.agentSlot).toLocaleString()}
                    </td>
                    <td className="px-4 py-2 whitespace-nowrap">
                      <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                        appt.status === 'Booked' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }`}>
                        {appt.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-card p-4">
          <h3 className="text-lg font-semibold mb-4">Vehicle Health Status</h3>
          <div className="space-y-4">
            {filteredVehicles.map((vehicle, idx) => (
              <div key={idx} className="border-l-4 border-yellow-500 pl-4 py-2 bg-yellow-50 rounded-r">
                <div className="flex justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{vehicle.customer}</p>
                    <p className="text-sm text-gray-600">{vehicle.oem} {vehicle.model} • {vehicle.vin}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-yellow-800">
                      {vehicle.predictedFailure}
                    </p>
                    <p className="text-xs text-gray-500">ETA: {vehicle.etaFailure}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
