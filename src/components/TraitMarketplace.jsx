import React, { useState } from 'react';
import { Search, Filter, Star, ShoppingCart } from 'lucide-react';
import TraitIcon from './TraitIcon';
import MarketplaceListing from './MarketplaceListing';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TraitMarketplace = ({ userTraits, onTraitPurchased }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRarity, setSelectedRarity] = useState('all');
  const [activeTab, setActiveTab] = useState('buy');
  const { createSession } = usePaymentContext();

  // Mock marketplace listings
  const marketplaceTraits = [
    { traitId: 'm1', name: 'Diamond Wings', rarity: 'legendary', type: 'wings', price: '0.01', seller: '0x123...789' },
    { traitId: 'm2', name: 'Fire Breath', rarity: 'epic', type: 'ability', price: '0.005', seller: '0x456...012' },
    { traitId: 'm3', name: 'Sparkle Tail', rarity: 'rare', type: 'tail', price: '0.002', seller: '0x789...345' },
    { traitId: 'm4', name: 'Cute Ears', rarity: 'common', type: 'ears', price: '0.001', seller: '0x012...678' },
  ];

  const handlePurchase = async (trait) => {
    try {
      await createSession();
      onTraitPurchased(trait);
      alert(`Successfully purchased ${trait.name}!`);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    }
  };

  const filteredTraits = marketplaceTraits.filter(trait => {
    const matchesSearch = trait.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesRarity = selectedRarity === 'all' || trait.rarity === selectedRarity;
    return matchesSearch && matchesRarity;
  });

  const rarityColors = {
    common: 'bg-gray-100 text-gray-700',
    rare: 'bg-blue-100 text-blue-700',
    epic: 'bg-purple-100 text-purple-700',
    legendary: 'bg-yellow-100 text-yellow-700'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Trait Marketplace</h2>
        <p className="text-text-secondary">
          Buy and sell unique traits for your pets
        </p>
      </div>

      {/* Tab Navigation */}
      <div className="bg-white rounded-lg shadow-card p-2">
        <div className="flex gap-1">
          {['buy', 'sell'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 px-4 rounded-lg font-medium capitalize transition-colors ${
                activeTab === tab
                  ? 'bg-purple-500 text-white'
                  : 'text-text-secondary hover:bg-purple-50'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'buy' ? (
        <>
          {/* Search and Filters */}
          <div className="bg-white rounded-lg shadow-card p-4 space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search traits..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>

            <div className="flex items-center gap-2">
              <Filter className="w-5 h-5 text-gray-400" />
              <select
                value={selectedRarity}
                onChange={(e) => setSelectedRarity(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-1 text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="all">All Rarities</option>
                <option value="common">Common</option>
                <option value="rare">Rare</option>
                <option value="epic">Epic</option>
                <option value="legendary">Legendary</option>
              </select>
            </div>
          </div>

          {/* Marketplace Listings */}
          <div className="space-y-4">
            {filteredTraits.map((trait) => (
              <MarketplaceListing
                key={trait.traitId}
                trait={trait}
                variant="buy"
                onAction={() => handlePurchase(trait)}
              />
            ))}
          </div>
        </>
      ) : (
        /* Sell Tab */
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-card p-6 text-center">
            <h3 className="font-semibold mb-2">Sell Your Traits</h3>
            <p className="text-text-secondary text-sm mb-4">
              List your valuable traits for other players to purchase
            </p>
          </div>

          {userTraits.length > 0 ? (
            <div className="space-y-4">
              {userTraits.map((trait) => (
                <MarketplaceListing
                  key={trait.traitId}
                  trait={trait}
                  variant="sell"
                  onAction={() => alert('Listing feature coming soon!')}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-card p-6 text-center">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="font-semibold mb-2">No Traits to Sell</h3>
              <p className="text-text-secondary text-sm">
                Acquire traits from the marketplace or create pets to get tradeable traits.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default TraitMarketplace;