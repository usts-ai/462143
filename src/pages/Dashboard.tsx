import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import DashboardIntro from '../components/DashboardIntro';
import Stats from '../components/Stats';
import PerformanceChart from '../components/PerformanceChart';
import ActiveRooms from '../components/ActiveRooms';
import ActiveUsers from '../components/ActiveUsers';
import ServerStatus from '../components/ServerStatus';

const Dashboard: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simuler un chargement
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);
    
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-indigo-900">
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ 
            opacity: [1, 0.5, 1],
            scale: [1, 1.05, 1],
          }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex flex-col items-center"
        >
          <div className="w-16 h-16 relative">
            <div className="w-16 h-16 rounded-full border-t-4 border-b-4 border-cyan-400 animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
              </svg>
            </div>
          </div>
          <p className="mt-4 text-white font-medium">Chargement du dashboard Vocale...</p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          {/* Dashboard Intro with Animation */}
          <section className="mb-8">
            <DashboardIntro />
          </section>
          
          {/* Stats Overview */}
          <section className="mb-8">
            <Stats />
          </section>
          
          {/* Two column layout for charts and activity */}
          <section className="mb-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left column - larger */}
            <div className="lg:col-span-2 space-y-8">
              <PerformanceChart />
              <ActiveRooms />
            </div>
            
            {/* Right column - smaller */}
            <div className="space-y-8">
              <ActiveUsers />
              <ServerStatus />
            </div>
          </section>
          
          {/* Quick Actions Section */}
          <section className="mb-8">
            <motion.div
              className="bg-white rounded-lg shadow-lg p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Actions rapides</h2>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                  { 
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" /></svg>,
                    label: 'Nouvelle salle',
                    color: 'bg-gradient-to-br from-blue-500 to-blue-700'
                  },
                  { 
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" /></svg>,
                    label: 'Configurer',
                    color: 'bg-gradient-to-br from-purple-500 to-purple-700'
                  },
                  { 
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>,
                    label: 'Analytique',
                    color: 'bg-gradient-to-br from-green-500 to-green-700'
                  },
                  { 
                    icon: <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
                    label: 'Support',
                    color: 'bg-gradient-to-br from-amber-500 to-amber-700'
                  },
                ].map((action, i) => (
                  <motion.div
                    key={i}
                    className={`${action.color} text-white rounded-lg shadow-lg p-4 flex flex-col items-center justify-center text-center cursor-pointer h-24`}
                    whileHover={{ scale: 1.05, y: -5 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="bg-white/20 rounded-full p-3 mb-2">
                      {action.icon}
                    </div>
                    <span className="font-medium">{action.label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Dashboard;
