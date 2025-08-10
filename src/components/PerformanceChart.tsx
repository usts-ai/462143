import React, { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { motion } from 'framer-motion';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const PerformanceChart: React.FC = () => {
  const [currentView, setCurrentView] = useState<'latence' | 'cpu' | 'utilisateurs'>('latence');
  
  // Mock data for latency over time
  const latencyData = {
    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    datasets: [
      {
        fill: true,
        label: 'Latence (ms)',
        data: [85, 72, 78, 75, 60, 68, 75, 82, 70],
        borderColor: 'rgba(0, 123, 255, 1)',
        backgroundColor: 'rgba(0, 123, 255, 0.1)',
        tension: 0.4,
      },
    ],
  };
  
  // Mock data for CPU usage
  const cpuData = {
    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    datasets: [
      {
        fill: true,
        label: 'Utilisation CPU (%)',
        data: [32, 45, 62, 70, 54, 48, 60, 65, 55],
        borderColor: 'rgba(123, 31, 162, 1)',
        backgroundColor: 'rgba(123, 31, 162, 0.1)',
        tension: 0.4,
      },
    ],
  };
  
  // Mock data for active users
  const usersData = {
    labels: ['9:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00'],
    datasets: [
      {
        fill: true,
        label: 'Utilisateurs actifs',
        data: [1200, 1500, 1800, 2100, 2300, 2400, 2250, 2000, 1750],
        borderColor: 'rgba(64, 224, 208, 1)',
        backgroundColor: 'rgba(64, 224, 208, 0.1)',
        tension: 0.4,
      },
    ],
  };
  
  // Chart options
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
    },
    scales: {
      y: {
        beginAtZero: currentView === 'utilisateurs' ? true : false,
        grid: {
          color: 'rgba(255, 255, 255, 0.05)',
        },
      },
      x: {
        grid: {
          display: false,
        },
      },
    },
    elements: {
      point: {
        radius: 3,
        hoverRadius: 6,
      },
    },
  };
  
  // Select data based on current view
  const currentData = () => {
    switch (currentView) {
      case 'latence':
        return latencyData;
      case 'cpu':
        return cpuData;
      case 'utilisateurs':
        return usersData;
      default:
        return latencyData;
    }
  };
  
  // Define menu items
  const menuItems = [
    { id: 'latence', label: 'Latence', color: 'border-blue-500' },
    { id: 'cpu', label: 'CPU', color: 'border-purple-500' },
    { id: 'utilisateurs', label: 'Utilisateurs', color: 'border-cyan-500' },
  ];

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Performance en temps réel</h2>
          <p className="text-gray-500">Monitoring de l'application (aujourd'hui)</p>
        </div>
        
        <div className="flex mt-3 md:mt-0 space-x-2 overflow-x-auto">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setCurrentView(item.id as any)}
              className={`px-4 py-2 rounded-full transition-all text-sm font-medium border-b-2 ${
                currentView === item.id
                  ? `${item.color} text-gray-800`
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      
      <motion.div
        key={currentView}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="h-72"
      >
        <Line data={currentData()} options={options} />
      </motion.div>
      
      <div className="grid grid-cols-3 gap-4 mt-6">
        {[
          { label: 'Moyenne', value: currentView === 'latence' ? '73 ms' : currentView === 'cpu' ? '54%' : '1950' },
          { label: 'Max', value: currentView === 'latence' ? '85 ms' : currentView === 'cpu' ? '70%' : '2400' },
          { label: 'Min', value: currentView === 'latence' ? '60 ms' : currentView === 'cpu' ? '32%' : '1200' },
        ].map((stat, index) => (
          <div key={index} className="bg-gray-50 rounded-lg p-3 text-center">
            <p className="text-gray-500 text-xs mb-1">{stat.label}</p>
            <p className="text-gray-800 font-semibold">{stat.value}</p>
          </div>
        ))}
      </div>
    </motion.div>
  );
};

export default PerformanceChart;
