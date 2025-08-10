import React from 'react';
import { motion } from 'framer-motion';

interface User {
  id: string;
  name: string;
  avatarUrl: string;
  role: string;
  status: 'speaking' | 'online' | 'muted' | 'handRaised';
  roomName: string;
}

const ActiveUsers: React.FC = () => {
  // Mock data for active users
  const users: User[] = [
    {
      id: '1',
      name: 'Emma Laurent',
      avatarUrl: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=150',
      role: 'Hôte',
      status: 'speaking',
      roomName: 'Conférence Tech Innovations 2025'
    },
    {
      id: '2',
      name: 'Lucas Martin',
      avatarUrl: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=150',
      role: 'Co-hôte',
      status: 'online',
      roomName: 'Conférence Tech Innovations 2025'
    },
    {
      id: '3',
      name: 'Chloé Dubois',
      avatarUrl: 'https://images.pexels.com/photos/38554/girl-people-landscape-sun-38554.jpeg?auto=compress&cs=tinysrgb&w=150',
      role: 'Participant',
      status: 'handRaised',
      roomName: 'Webinaire IA & Audio'
    },
    {
      id: '4',
      name: 'Antoine Lefèvre',
      avatarUrl: 'https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=150',
      role: 'Hôte',
      status: 'speaking',
      roomName: 'Atelier SFU avec Mediasoup'
    },
    {
      id: '5',
      name: 'Sophie Bernard',
      avatarUrl: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      role: 'Participant',
      status: 'muted',
      roomName: 'Implémentation WebRTC'
    }
  ];

  // Status icons and colors
  const statusIcons = {
    speaking: (
      <div className="relative">
        <span className="absolute -top-1 -right-1 flex h-3 w-3">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
        </span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-green-500" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z" clipRule="evenodd" />
        </svg>
      </div>
    ),
    online: <span className="inline-block h-2.5 w-2.5 rounded-full bg-green-500 mr-1"></span>,
    muted: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M13.477 14.89A6 6 0 015.11 6.524l8.367 8.368zm1.414-1.414L6.524 5.11a6 6 0 018.367 8.367zM18 10a8 8 0 11-16 0 8 8 0 0116 0z" clipRule="evenodd" />
      </svg>
    ),
    handRaised: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-amber-500" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6.625 2.655A9 9 0 0119 11a1 1 0 11-2 0A7 7 0 004.375 7.5V5.37A7 7 0 013.5 11a1 1 0 01-2 0A9 9 0 017.5 3.15V2a1 1 0 012 0v.5a1 1 0 01-.875 1v-.845z" clipRule="evenodd" />
      </svg>
    )
  };

  const statusLabels = {
    speaking: 'En train de parler',
    online: 'En ligne',
    muted: 'Micro coupé',
    handRaised: 'Main levée'
  };

  const roleColors = {
    'Hôte': 'bg-purple-100 text-purple-800',
    'Co-hôte': 'bg-blue-100 text-blue-800',
    'Participant': 'bg-gray-100 text-gray-800'
  };

  return (
    <motion.div
      className="bg-white rounded-lg shadow-lg p-6"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      viewport={{ once: true }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-gray-800">Utilisateurs actifs</h2>
        <a href="#" className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center">
          Voir tous 
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </a>
      </div>

      <div className="space-y-4">
        {users.map((user, index) => (
          <motion.div
            key={user.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.02 }}
          >
            <div className="flex items-center">
              <div className="relative">
                <img
                  src={user.avatarUrl}
                  alt={user.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div className="absolute bottom-0 right-0">
                  {statusIcons[user.status]}
                </div>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">{user.name}</p>
                <div className="flex items-center mt-1">
                  <span className={`px-2 py-0.5 text-xs font-medium rounded-full ${roleColors[user.role as keyof typeof roleColors]}`}>
                    {user.role}
                  </span>
                  <span className="mx-1.5 text-gray-300">•</span>
                  <span className="text-xs text-gray-500">{statusLabels[user.status]}</span>
                </div>
              </div>
            </div>
            <div className="text-xs text-gray-500 text-right">
              <p className="truncate max-w-[150px]">{user.roomName}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="flex justify-center mt-6">
        <button className="text-indigo-600 hover:text-indigo-800 text-sm font-medium">
          Charger plus d'utilisateurs
        </button>
      </div>
    </motion.div>
  );
};

export default ActiveUsers;
