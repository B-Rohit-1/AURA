// src/pages/SettingsAbout.tsx
import React from 'react';

const SettingsAbout: React.FC = () => {
  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Settings & About</h2>
      <div className="bg-white rounded-xl shadow-card p-6 space-y-6">
        <div>
          <h3 className="text-lg font-medium mb-2">Application Settings</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Dark Mode</p>
                <p className="text-sm text-gray-500">Enable dark theme</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Notifications</p>
                <p className="text-sm text-gray-500">Enable desktop notifications</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" value="" className="sr-only peer" defaultChecked />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
              </label>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4">About AURA</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-700">
              AURA (Agentic Unified Resource Assistant) is an advanced AI-powered platform for predictive maintenance and customer engagement in the automotive industry.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="font-medium">Version</p>
                <p className="text-gray-600">1.0.0</p>
              </div>
              <div>
                <p className="font-medium">Last Updated</p>
                <p className="text-gray-600">November 30, 2025</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-6">
          <h3 className="text-lg font-medium mb-4">Support</h3>
          <div className="space-y-2 text-sm">
            <p>For support, please contact:</p>
            <p className="text-primary">support@auratech.com</p>
            <p>+1 (555) 123-4567</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsAbout;