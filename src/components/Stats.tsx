import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
  color: string;
  change?: {
    value: string;
    isPositive: boolean;
  };
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, color, change, delay = 0 }) => {
  return (
    <motion.div
      className={`bg-white rounded-lg shadow-lg p-6 ${color} relative overflow-hidden`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.02, boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}
    >
      <div className="absolute right-0 top-0 h-full w-32 bg-gradient-to-l from-white/10 to-transparent" />
      <div className="flex justify-between items-start">
        <div>
          <p className="text-white/80 font-medium text-sm mb-1">{title}</p>
          <h3 className="text-white text-2xl font-bold">{value}</h3>
          {change && (
            <div className="flex items-center mt-2">
              <span className={`text-xs font-medium ${change.isPositive ? 'text-green-300' : 'text-red-300'}`}>
                {change.isPositive ? '↑' : '↓'} {change.value}
              </span>
              <span className="text-xs text-white/60 ml-1">vs dernier mois</span>
            </div>
          )}
        </div>
        <div className="bg-white/20 rounded-lg p-3">
          {icon}
        </div>
      </div>
    </motion.div>
  );
};

const Stats: React.FC = () => {
  const stats = [
    {
      title: 'Utilisateurs actifs',
      value: '2 487',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      color: 'bg-gradient-to-r from-blue-600 to-blue-800',
      change: {
        value: '12%',
        isPositive: true,
      },
    },
    {
      title: 'Salles actives',
      value: '178',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      color: 'bg-gradient-to-r from-purple-600 to-purple-800',
      change: {
        value: '8%',
        isPositive: true,
      },
    },
    {
      title: 'Latence moyenne',
      value: '72 ms',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
      color: 'bg-gradient-to-r from-cyan-500 to-cyan-700',
      change: {
        value: '15%',
        isPositive: true,
      },
    },
    {
      title: 'Disponibilité',
      value: '99.8%',
      icon: (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      color: 'bg-gradient-to-r from-green-600 to-green-800',
      change: {
        value: '0.3%',
        isPositive: true,
      },
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <StatCard
          key={stat.title}
          title={stat.title}
          value={stat.value}
          icon={stat.icon}
          color={stat.color}
          change={stat.change}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
};

export default Stats;
