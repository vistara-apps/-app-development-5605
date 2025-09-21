import React, { useState, useEffect } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import WelcomeBanner from './components/WelcomeBanner';
import PetDesignStudio from './components/PetDesignStudio';
import PetCollection from './components/PetCollection';
import TraitMarketplace from './components/TraitMarketplace';
import CommunityChallenge from './components/CommunityChallenge';
import Navigation from './components/Navigation';
import { Sparkles, Palette, ShoppingBag, Users, Heart } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('home');
  const [userPets, setUserPets] = useState([]);
  const [userTraits, setUserTraits] = useState([]);

  // Mock data initialization
  useEffect(() => {
    if (isConnected) {
      // Initialize with sample pets
      setUserPets([
        {
          petId: '1',
          name: 'Cosmic Kitty',
          image: '/api/placeholder/200/200',
          traits: ['Sparkly Fur', 'Star Eyes'],
          level: 5,
          xp: 750,
          evolutionStage: 'Teen'
        }
      ]);
      
      setUserTraits([
        { traitId: '1', name: 'Rainbow Mane', rarity: 'epic', type: 'hair' },
        { traitId: '2', name: 'Golden Claws', rarity: 'rare', type: 'accessory' }
      ]);
    }
  }, [isConnected]);

  const addPet = (newPet) => {
    setUserPets(prev => [...prev, newPet]);
  };

  const addTrait = (trait) => {
    setUserTraits(prev => [...prev, trait]);
  };

  const tabs = [
    { id: 'home', label: 'Home', icon: Heart },
    { id: 'design', label: 'Design', icon: Palette },
    { id: 'collection', label: 'Pets', icon: Sparkles },
    { id: 'marketplace', label: 'Market', icon: ShoppingBag },
    { id: 'challenges', label: 'Challenges', icon: Users },
  ];

  const renderActiveTab = () => {
    switch (activeTab) {
      case 'home':
        return <WelcomeBanner userPets={userPets} />;
      case 'design':
        return <PetDesignStudio onPetCreated={addPet} />;
      case 'collection':
        return <PetCollection pets={userPets} />;
      case 'marketplace':
        return <TraitMarketplace userTraits={userTraits} onTraitPurchased={addTrait} />;
      case 'challenges':
        return <CommunityChallenge userPets={userPets} />;
      default:
        return <WelcomeBanner userPets={userPets} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 via-pink-50 to-blue-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md border-b border-purple-200 sticky top-0 z-50">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              ChronoCritters
            </h1>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 py-6 pb-20">
        {isConnected ? (
          renderActiveTab()
        ) : (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-4">Welcome to ChronoCritters</h2>
            <p className="text-text-secondary mb-6">
              Breed, evolve, and trade AI-generated pets on Base blockchain.
            </p>
            <p className="text-sm text-text-secondary">
              Please connect your wallet to start your journey!
            </p>
          </div>
        )}
      </main>

      {/* Navigation */}
      {isConnected && (
        <Navigation 
          tabs={tabs} 
          activeTab={activeTab} 
          onTabChange={setActiveTab} 
        />
      )}
    </div>
  );
}

export default App;