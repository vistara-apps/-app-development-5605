import React from 'react';
import { Star, TrendingUp } from 'lucide-react';

const PetCard = ({ pet, variant = 'large' }) => {
  const isSmall = variant === 'small';
  
  return (
    <div className={`bg-white rounded-lg shadow-card p-${isSmall ? '4' : '6'}`}>
      <div className={`flex ${isSmall ? 'items-center gap-3' : 'flex-col'}`}>
        {/* Pet Avatar */}
        <div className={`${isSmall ? 'w-12 h-12' : 'w-20 h-20'} bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center ${isSmall ? '' : 'mx-auto mb-4'}`}>
          <span className={`${isSmall ? 'text-lg' : 'text-3xl'}`}>🐱</span>
        </div>

        <div className={`flex-1 ${isSmall ? '' : 'text-center'}`}>
          {/* Pet Info */}
          <h3 className={`font-semibold ${isSmall ? 'text-base' : 'text-lg'} mb-1`}>
            {pet.name}
          </h3>
          <p className={`text-text-secondary ${isSmall ? 'text-xs' : 'text-sm'}`}>
            Level {pet.level} • {pet.evolutionStage}
          </p>

          {/* XP Bar */}
          {!isSmall && (
            <div className="w-full bg-gray-200 rounded-full h-2 mt-2 mb-3">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full" 
                style={{ width: `${(pet.xp % 200) / 2}%` }}
              ></div>
            </div>
          )}

          {/* Traits */}
          {!isSmall && (
            <div className="flex flex-wrap gap-1 justify-center mb-4">
              {pet.traits.slice(0, 3).map((trait, index) => (
                <span
                  key={index}
                  className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-medium"
                >
                  {trait}
                </span>
              ))}
              {pet.traits.length > 3 && (
                <span className="px-2 py-1 bg-gray-100 text-gray-600 rounded-full text-xs">
                  +{pet.traits.length - 3}
                </span>
              )}
            </div>
          )}

          {/* Actions */}
          {!isSmall && (
            <div className="flex gap-2">
              <button className="flex-1 bg-purple-100 text-purple-700 rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-1">
                <Star className="w-4 h-4" />
                Care
              </button>
              <button className="flex-1 bg-blue-100 text-blue-700 rounded-lg py-2 text-sm font-medium flex items-center justify-center gap-1">
                <TrendingUp className="w-4 h-4" />
                Train
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PetCard;