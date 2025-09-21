import React from 'react';
import { Sparkles, TrendingUp, Users, Star } from 'lucide-react';

const WelcomeBanner = ({ userPets }) => {
  const stats = [
    { label: 'My Pets', value: userPets.length, icon: Sparkles },
    { label: 'Total XP', value: userPets.reduce((sum, pet) => sum + pet.xp, 0), icon: TrendingUp },
    { label: 'Community', value: '2.4k', icon: Users },
    { label: 'Rank', value: '#156', icon: Star },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Header */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h2 className="text-2xl font-bold mb-2">Welcome back, Trainer!</h2>
        <p className="text-text-secondary">
          Your AI companions are ready for new adventures.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white rounded-lg shadow-card p-4 text-center">
            <div className="flex justify-center mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <stat.icon className="w-5 h-5 text-white" />
              </div>
            </div>
            <div className="text-2xl font-bold text-primary">{stat.value}</div>
            <div className="text-sm text-text-secondary">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Featured Pet */}
      {userPets.length > 0 && (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="text-lg font-semibold mb-4">Featured Pet</h3>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <span className="text-2xl">🐱</span>
            </div>
            <div className="flex-1">
              <h4 className="font-semibold">{userPets[0].name}</h4>
              <p className="text-sm text-text-secondary">Level {userPets[0].level} • {userPets[0].evolutionStage}</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" 
                  style={{ width: `${(userPets[0].xp % 200) / 2}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-4">
        <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg p-4 text-center font-semibold">
          Create New Pet
        </button>
        <button className="bg-white border border-purple-200 text-purple-600 rounded-lg p-4 text-center font-semibold">
          Join Challenge
        </button>
      </div>
    </div>
  );
};

export default WelcomeBanner;