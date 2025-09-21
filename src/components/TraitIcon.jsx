import React from 'react';
import { Star, Crown, Gem } from 'lucide-react';

const TraitIcon = ({ trait, variant = 'common' }) => {
  const icons = {
    common: Star,
    rare: Star,
    epic: Crown,
    legendary: Gem
  };

  const colors = {
    common: 'bg-gray-100 text-gray-600',
    rare: 'bg-blue-100 text-blue-600',
    epic: 'bg-purple-100 text-purple-600',
    legendary: 'bg-yellow-100 text-yellow-600'
  };

  const Icon = icons[variant] || Star;
  const colorClass = colors[variant] || colors.common;

  return (
    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${colorClass}`}>
      <Icon className="w-4 h-4" />
    </div>
  );
};

export default TraitIcon;