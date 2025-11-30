// src/pages/AgentOrchestration.tsx
import React, { useState } from 'react';
import { agents as mockAgents } from '../mock/mockAgents';

const statusColors: Record<string, string> = {
  Online: 'bg-green-100 text-green-800',
  Degraded: 'bg-yellow-100 text-yellow-800',
  Offline: 'bg-red-100 text-red-800',
};

const AgentOrchestration: React.FC = () => {
  const [agents, setAgents] = useState(mockAgents);
  const [selectedAgent, setSelectedAgent] = useState<number | null>(null);

  const handleAction = (idx: number, action: 'start' | 'stop' | 'restart') => {
    // UI-only mock action
    setAgents(prev => prev.map((a, i) => i === idx ? {
      ...a,
      status: action === 'stop' ? 'Offline' : action === 'start' ? 'Online' : 'Degraded',
      online: action !== 'stop',
      avgResponseMs: action === 'restart' ? 100 : a.avgResponseMs,
    } : a));
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Agent Orchestration</h2>
        <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-dark">+ Add Agent</button>
      </div>
      <div className="bg-white rounded-xl shadow-card p-6 overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Name</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Type</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Avg. Response</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Msgs/Hour</th>
              <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {agents.map((agent, idx) => (
              <tr key={agent.name} className="hover:bg-gray-50">
                <td className="px-4 py-2 font-medium">{agent.name}</td>
                <td className="px-4 py-2">{agent.type}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 text-xs rounded-full ${statusColors[agent.status]}`}>{agent.status}</span>
                </td>
                <td className="px-4 py-2">{agent.avgResponseMs ? `${agent.avgResponseMs} ms` : '-'}</td>
                <td className="px-4 py-2">{agent.msgPerHour}</td>
                <td className="px-4 py-2">
                  <div className="flex gap-2">
                    <button className="px-2 py-1 bg-green-100 text-green-800 rounded hover:bg-green-200 text-xs font-medium" onClick={() => handleAction(idx, 'start')}>Start</button>
                    <button className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded hover:bg-yellow-200 text-xs font-medium" onClick={() => handleAction(idx, 'restart')}>Restart</button>
                    <button className="px-2 py-1 bg-red-100 text-red-800 rounded hover:bg-red-200 text-xs font-medium" onClick={() => handleAction(idx, 'stop')}>Stop</button>
                    <button className="px-2 py-1 border border-gray-300 rounded hover:bg-gray-100 text-xs font-medium" onClick={() => setSelectedAgent(idx)}>Details</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {selectedAgent !== null && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold">Agent Details</h3>
              <button onClick={() => setSelectedAgent(null)} className="text-gray-500 hover:text-gray-700">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="space-y-2">
              <div><span className="font-medium">Name:</span> {agents[selectedAgent].name}</div>
              <div><span className="font-medium">Type:</span> {agents[selectedAgent].type}</div>
              <div><span className="font-medium">Status:</span> {agents[selectedAgent].status}</div>
              <div><span className="font-medium">Avg. Response:</span> {agents[selectedAgent].avgResponseMs} ms</div>
              <div><span className="font-medium">Messages/Hour:</span> {agents[selectedAgent].msgPerHour}</div>
              <div><span className="font-medium">Online:</span> {agents[selectedAgent].online ? 'Yes' : 'No'}</div>
            </div>
            <div className="mt-4 flex gap-2 justify-end">
              <button className="px-4 py-2 bg-primary text-white rounded hover:bg-primary-dark" onClick={() => setSelectedAgent(null)}>Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentOrchestration;