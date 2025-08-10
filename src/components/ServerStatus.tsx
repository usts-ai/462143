import React from 'react';
import { motion } from 'framer-motion';

interface ServerInfo {
  id: string;
  name: string;
  status: 'online' | 'warning' | 'offline';
  load: number;
  memory: number;
  uptime: string;
  region: string;
}

const ServerStatus: React.FC = () => {
  // Mock data for servers
  const servers: ServerInfo[] = [
    {
      id: '1',
      name: 'MediaSoup SFU Principal',
      status: 'online',
      load: 42,
      memory: 65,
      uptime: '43 jours',
      region: 'Paris'
    },
    {
      id: '2',
      name: 'STUN/TURN Server',
      status: 'online',
      load: 28,
      memory: 45,
      uptime: '30 jours',
      region: 'Paris'
    },
    {
      id: '3',
      name: 'MediaSoup SFU Backup',
      status: 'online',
      load: 17,
      memory: 32,
      uptime: '22 jours',
      region: 'Francfort'
    },
    {
      id: '4',
      name: 'Socket.IO Broker',
      status: 'warning',
      load: 78,
      memory: 83,
      uptime: '12 jours',
      region: 'Paris'
    },
  ];

  const statusColors = {
    online: 'bg-green-500',
    warning: 'bg-amber-500',
    offline: 'bg-red-500'
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'online': return 'En ligne';
      case 'warning': return 'Attention';
      case 'offline': return 'Hors ligne';
      default: return status;
    }
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      viewport={{ once: true }}
    >
      <h2 className="text-xl font-bold text-gray-800 mb-6">Statut des serveurs WebRTC</h2>
      
      <div className="space-y-5">
        {servers.map((server, index) => (
          <motion.div
            key={server.id}
            className="p-4 bg-gray-50 rounded-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ 
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
            }}
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center">
                <div className={`h-3 w-3 rounded-full ${statusColors[server.status]} mr-3`}></div>
                <div>
                  <h3 className="font-medium text-gray-900">{server.name}</h3>
                  <span className="text-xs text-gray-500">
                    {getStatusLabel(server.status)} • {server.region} • Up {server.uptime}
                  </span>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <button className="p-1.5 bg-gray-100 rounded-md hover:bg-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M5 4a1 1 0 00-2 0v7.268a2 2 0 000 3.464V16a1 1 0 102 0v-1.268a2 2 0 000-3.464V4zM11 4a1 1 0 10-2 0v1.268a2 2 0 000 3.464V16a1 1 0 102 0V8.732a2 2 0 000-3.464V4zM16 3a1 1 0 011 1v7.268a2 2 0 010 3.464V16a1 1 0 11-2 0v-1.268a2 2 0 010-3.464V4a1 1 0 011-1z" />
                  </svg>
                </button>
                <button className="p-1.5 bg-gray-100 rounded-md hover:bg-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10 12a2 2 0 100-4 2 2 0 000 4z" />
                    <path fillRule="evenodd" d="M.458 10C1.732 5.943 5.522 3 10 3s8.268 2.943 9.542 7c-1.274 4.057-5.064 7-9.542 7S1.732 14.057.458 10zM14 10a4 4 0 11-8 0 4 4 0 018 0z" clipRule="evenodd" />
                  </svg>
                </button>
                <button className="p-1.5 bg-gray-100 rounded-md hover:bg-gray-200">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M11.49 3.17c-.38-1.56-2.6-1.56-2.98 0a1.532 1.532 0 01-2.286.948c-1.372-.836-2.942.734-2.106 2.106.54.886.061 2.042-.947 2.287-1.561.379-1.561 2.6 0 2.978a1.532 1.532 0 01.947 2.287c-.836 1.372.734 2.942 2.106 2.106a1.532 1.532 0 012.287.947c.379 1.561 2.6 1.561 2.978 0a1.533 1.533 0 012.287-.947c1.372.836 2.942-.734 2.106-2.106a1.533 1.533 0 01.947-2.287c1.561-.379 1.561-2.6 0-2.978a1.532 1.532 0 01-.947-2.287c.836-1.372-.734-2.942-2.106-2.106a1.532 1.532 0 01-2.287-.947zM10 13a3 3 0 100-6 3 3 0 000 6z" clipRule="evenodd" />
                  </svg>
                </button>
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Charge CPU</p>
                <div className="flex items-center">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className={`h-2 rounded-full ${server.load > 75 ? 'bg-red-500' : server.load > 50 ? 'bg-amber-500' : 'bg-green-500'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${server.load}%` }}
                      transition={{ duration: 1, delay: 0.5 + index * 0.1 }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-700 ml-2">{server.load}%</span>
                </div>
              </div>
              
              <div>
                <p className="text-xs font-medium text-gray-500 mb-1">Utilisation mémoire</p>
                <div className="flex items-center">
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <motion.div 
                      className={`h-2 rounded-full ${server.memory > 75 ? 'bg-red-500' : server.memory > 50 ? 'bg-amber-500' : 'bg-green-500'}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${server.memory}%` }}
                      transition={{ duration: 1, delay: 0.7 + index * 0.1 }}
                    />
                  </div>
                  <span className="text-xs font-medium text-gray-700 ml-2">{server.memory}%</span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 text-center">
        <motion.button
          className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Vérifier tous les serveurs
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ServerStatus;
