import React from 'react';
import { ShoppingCart, Tag, User } from 'lucide-react';
import TraitIcon from './TraitIcon';

const MarketplaceListing = ({ trait, variant = 'buy', onAction }) => {
  const isBuyVariant = variant === 'buy';

  const rarityColors = {
    common: 'bg-gray-100 text-gray-700',
    rare: 'bg-blue-100 text-blue-700',
    epic: 'bg-purple-100 text-purple-700',
    legendary: 'bg-yellow-100 text-yellow-700'
  };

  return (
    <div className="bg-white rounded-lg shadow-card p-4">
      <div className="flex items-center gap-4">
        {/* Trait Icon */}
        <TraitIcon trait={trait} variant={trait.rarity} />

        {/* Trait Info */}
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold">{trait.name}</h3>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${rarityColors[trait.rarity]}`}>
              {trait.rarity}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-text-secondary">
            <span className="capitalize">{trait.type}</span>
            {isBuyVariant && trait.seller && (
              <div className="flex items-center gap-1">
                <User className="w-3 h-3" />
                <span>{trait.seller}</span>
              </div>
            )}
          </div>
        </div>

        {/* Price and Action */}
        <div className="text-right">
          {isBuyVariant && trait.price && (
            <div className="text-lg font-bold text-primary mb-2">
              {trait.price} ETH
            </div>
          )}
          
          <button
            onClick={onAction}
            className={`px-4 py-2 rounded-lg font-medium flex items-center gap-2 ${
              isBuyVariant
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white'
                : 'bg-green-100 text-green-700 hover:bg-green-200'
            }`}
          >
            {isBuyVariant ? (
              <>
                <ShoppingCart className="w-4 h-4" />
                Buy
              </>
            ) : (
              <>
                <Tag className="w-4 h-4" />
                List
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default MarketplaceListing;