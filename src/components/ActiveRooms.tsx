import React, { useState } from 'react';
import { motion } from 'framer-motion';

interface Room {
  id: string;
  name: string;
  participants: number;
  maxCapacity: number;
  host: string;
  avatarUrl: string;
  status: 'active' | 'full' | 'ending';
  startTime: string;
  duration: string;
}

const ActiveRooms: React.FC = () => {
  const [filter, setFilter] = useState<'all' | 'active' | 'full' | 'ending'>('all');
  
  const rooms: Room[] = [
    {
      id: '1',
      name: 'Conférence Tech Innovations 2025',
      participants: 758,
      maxCapacity: 1000,
      host: 'Marie Dubois',
      avatarUrl: 'https://images.pexels.com/photos/3992656/pexels-photo-3992656.png?auto=compress&cs=tinysrgb&w=150',
      status: 'active',
      startTime: '10:00',
      duration: '1h 32m'
    },
    {
      id: '2',
      name: 'Webinaire IA & Audio',
      participants: 425,
      maxCapacity: 500,
      host: 'Thomas Martin',
      avatarUrl: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=150',
      status: 'active',
      startTime: '11:15',
      duration: '45m'
    },
    {
      id: '3',
      name: 'Atelier SFU avec Mediasoup',
      participants: 128,
      maxCapacity: 150,
      host: 'Alice Bernard',
      avatarUrl: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=150',
      status: 'active',
      startTime: '9:30',
      duration: '2h 15m'
    },
    {
      id: '4',
      name: 'Implémentation WebRTC',
      participants: 50,
      maxCapacity: 50,
      host: 'Julien Petit',
      avatarUrl: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150',
      status: 'full',
      startTime: '14:00',
      duration: '1h'
    },
    {
      id: '5',
      name: 'Optimisation de latence audio',
      participants: 72,
      maxCapacity: 100,
      host: 'Sophie Dupont',
      avatarUrl: 'https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150',
      status: 'ending',
      startTime: '8:45',
      duration: '2h 30m'
    },
  ];

  const filteredRooms = filter === 'all' ? rooms : rooms.filter(room => room.status === filter);

  const statusColors = {
    active: 'bg-green-100 text-green-800',
    full: 'bg-amber-100 text-amber-800',
    ending: 'bg-purple-100 text-purple-800',
  };

  const getStatusLabel = (status: string) => {
    switch(status) {
      case 'active': return 'En cours';
      case 'full': return 'Complet';
      case 'ending': return 'Se termine';
      default: return status;
    }
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      viewport={{ once: true }}
    >
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Salles actives</h2>
        
        <div className="flex space-x-2 mt-3 sm:mt-0">
          <button 
            onClick={() => setFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
              filter === 'all' 
                ? 'bg-indigo-100 text-indigo-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Toutes
          </button>
          <button 
            onClick={() => setFilter('active')}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
              filter === 'active' 
                ? 'bg-green-100 text-green-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            En cours
          </button>
          <button 
            onClick={() => setFilter('full')}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
              filter === 'full' 
                ? 'bg-amber-100 text-amber-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Complètes
          </button>
          <button 
            onClick={() => setFilter('ending')}
            className={`px-3 py-1.5 text-xs font-medium rounded-full transition-all ${
              filter === 'ending' 
                ? 'bg-purple-100 text-purple-700' 
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Se terminent
          </button>
        </div>
      </div>
      
      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Salle</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Host</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Durée</th>
              <th className="py-3 px-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {filteredRooms.length > 0 ? (
              filteredRooms.map((room, index) => (
                <motion.tr 
                  key={room.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)' }}
                  className="cursor-pointer"
                >
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="ml-0">
                        <div className="text-sm font-medium text-gray-900">{room.name}</div>
                        <div className="text-xs text-gray-500">Début: {room.startTime}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <img className="h-8 w-8 rounded-full object-cover" src={room.avatarUrl} alt={room.host} />
                      <div className="ml-3">
                        <div className="text-sm font-medium text-gray-900">{room.host}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{room.participants}/{room.maxCapacity}</div>
                    <div className="w-24 bg-gray-200 rounded-full h-1.5 mt-1">
                      <div 
                        className="bg-blue-600 h-1.5 rounded-full"
                        style={{ width: `${(room.participants / room.maxCapacity) * 100}%` }}
                      ></div>
                    </div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{room.duration}</div>
                  </td>
                  <td className="py-4 px-4 whitespace-nowrap">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${statusColors[room.status]}`}>
                      {getStatusLabel(room.status)}
                    </span>
                  </td>
                </motion.tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} className="py-4 px-4 text-center text-sm text-gray-500">
                  Aucune salle ne correspond à votre filtre.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ActiveRooms;
