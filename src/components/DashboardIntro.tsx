import React from 'react';
import { motion } from 'framer-motion';

const DashboardIntro: React.FC = () => {
  return (
    <motion.div
      className="relative bg-gradient-to-r from-indigo-800 to-purple-900 rounded-lg overflow-hidden shadow-lg"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-400 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -20, 0],
            y: [0, 20, 0],
          }}
          transition={{ duration: 8, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute top-10 left-10 w-72 h-72 bg-purple-500 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            x: [0, 30, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
        />
        <motion.div
          className="absolute -bottom-20 left-1/2 w-56 h-56 bg-blue-600 rounded-full opacity-20 blur-3xl"
          animate={{
            scale: [1, 1.2, 1],
            x: [0, -40, 0],
            y: [0, -20, 0],
          }}
          transition={{ duration: 9, repeat: Infinity, repeatType: 'reverse' }}
        />
      </div>
      
      <div className="relative z-10 px-8 py-10 md:py-12 md:px-12 flex flex-col md:flex-row items-center">
        <motion.div 
          className="mb-6 md:mb-0 md:mr-10 md:w-2/3"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          <motion.div 
            className="inline-block px-3 py-1 bg-indigo-900/50 backdrop-blur-sm rounded-full text-cyan-300 text-sm font-medium mb-4"
            whileHover={{ scale: 1.05 }}
          >
            Plateforme Audio Temps Réel
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Bienvenue sur le dashboard <span className="text-gradient bg-gradient-to-r from-cyan-300 to-blue-400">Vocale</span>
          </h1>
          <p className="text-indigo-100 text-lg mb-6">
            Gérez vos salles audio en temps réel, suivez les performances et optimisez l'expérience utilisateur avec une latence minimale.
          </p>
          <div className="flex flex-wrap gap-3">
            <motion.button
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-400 to-blue-500 text-white font-medium rounded-lg shadow-lg hover:shadow-xl flex items-center"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
              </svg>
              Créer une salle
            </motion.button>
            <motion.button
              className="px-5 py-2.5 bg-white/10 text-white font-medium rounded-lg backdrop-blur-sm border border-white/20 hover:bg-white/20"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Voir la documentation
            </motion.button>
          </div>
        </motion.div>

        <motion.div 
          className="relative w-full md:w-1/3 h-60 md:h-72"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div 
              className="w-48 h-48 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center relative overflow-hidden"
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            >
              <div className="absolute inset-0.5 rounded-full bg-indigo-900/90 flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-20 w-20 text-cyan-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
            </motion.div>
            
            {/* Animated wave patterns */}
            {[1, 2, 3].map((i) => (
              <motion.div
                key={i}
                className="absolute inset-0 border-4 border-cyan-400/30 rounded-full"
                initial={{ scale: 0.8, opacity: 0.1 }}
                animate={{ scale: i * 0.3 + 1, opacity: 0 }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.6,
                  ease: "easeOut",
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Stats ribbon */}
      <div className="relative z-10">
        <div className="bg-white/10 backdrop-blur-md border-t border-white/10 py-4 px-6 rounded-b-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { label: "Salles créées", value: "15 428" },
              { label: "Utilisateurs uniques", value: "256 312" },
              { label: "Temps de discussion", value: "1 245 heures" },
              { label: "Disponibilité", value: "99.8%" }
            ].map((stat, i) => (
              <motion.div
                key={i}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1, duration: 0.5 }}
              >
                <p className="text-white font-bold text-xl md:text-2xl">{stat.value}</p>
                <p className="text-indigo-200 text-sm">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default DashboardIntro;

// Add global styles for text gradient
const styleTag = document.createElement('style');
styleTag.innerHTML = `
  .text-gradient {
    background-clip: text;
    -webkit-background-clip: text;
    color: transparent;
  }
`;
document.head.appendChild(styleTag);
