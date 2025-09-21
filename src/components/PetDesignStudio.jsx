import React, { useState } from 'react';
import { Wand2, RefreshCw, Download, Sparkles } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PetDesignStudio = ({ onPetCreated }) => {
  const [prompt, setPrompt] = useState('');
  const [generatedPet, setGeneratedPet] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [petName, setPetName] = useState('');
  const { createSession } = usePaymentContext();

  const generatePet = async () => {
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    
    try {
      // Mock AI generation - in real app, would call OpenAI API
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const mockPet = {
        image: '/api/placeholder/300/300',
        traits: ['Mystical Aura', 'Shimmering Fur', 'Bright Eyes'],
        description: `A magical creature with ${prompt.toLowerCase()}`,
        stats: {
          strength: Math.floor(Math.random() * 10) + 1,
          agility: Math.floor(Math.random() * 10) + 1,
          intelligence: Math.floor(Math.random() * 10) + 1,
          charm: Math.floor(Math.random() * 10) + 1,
        }
      };
      
      setGeneratedPet(mockPet);
    } catch (error) {
      console.error('Generation failed:', error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleAdoptPet = async () => {
    if (!generatedPet || !petName.trim()) return;
    
    try {
      // Create payment session for premium pet adoption
      await createSession();
      
      const newPet = {
        petId: Date.now().toString(),
        name: petName,
        image: generatedPet.image,
        traits: generatedPet.traits,
        level: 1,
        xp: 0,
        evolutionStage: 'Baby',
        stats: generatedPet.stats
      };
      
      onPetCreated(newPet);
      
      // Reset form
      setPrompt('');
      setPetName('');
      setGeneratedPet(null);
      
      alert('Pet adopted successfully!');
    } catch (error) {
      console.error('Adoption failed:', error);
      alert('Adoption failed. Please try again.');
    }
  };

  const suggestedPrompts = [
    "A mystical dragon cat with crystal wings",
    "A fluffy space puppy with starry fur",
    "A wise owl bear with glowing runes",
    "A rainbow unicorn with butterfly wings"
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">AI Pet Design Studio</h2>
        <p className="text-text-secondary">
          Describe your dream pet and watch AI bring it to life!
        </p>
      </div>

      {/* Design Input */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <label className="block text-sm font-medium mb-2">Describe Your Pet</label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A fluffy cat with cosmic patterns and glowing eyes..."
          className="w-full p-3 border border-gray-300 rounded-lg resize-none h-24 focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />
        
        <button
          onClick={generatePet}
          disabled={!prompt.trim() || isGenerating}
          className="w-full mt-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {isGenerating ? (
            <>
              <RefreshCw className="w-5 h-5 animate-spin" />
              Generating...
            </>
          ) : (
            <>
              <Wand2 className="w-5 h-5" />
              Generate Pet
            </>
          )}
        </button>
      </div>

      {/* Suggested Prompts */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="font-semibold mb-3">Inspiration</h3>
        <div className="grid grid-cols-1 gap-2">
          {suggestedPrompts.map((suggestion, index) => (
            <button
              key={index}
              onClick={() => setPrompt(suggestion)}
              className="text-left p-2 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 transition-colors text-sm"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>

      {/* Generated Pet Result */}
      {generatedPet && (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="font-semibold mb-4">Your Generated Pet</h3>
          
          {/* Pet Preview */}
          <div className="text-center mb-6">
            <div className="w-48 h-48 bg-gradient-to-br from-purple-200 to-pink-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-6xl">🦄</span>
            </div>
            <p className="text-text-secondary text-sm">{generatedPet.description}</p>
          </div>

          {/* Traits */}
          <div className="mb-6">
            <h4 className="font-medium mb-2">Traits</h4>
            <div className="flex flex-wrap gap-2">
              {generatedPet.traits.map((trait, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                >
                  {trait}
                </span>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="mb-6">
            <h4 className="font-medium mb-2">Base Stats</h4>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(generatedPet.stats).map(([stat, value]) => (
                <div key={stat} className="flex justify-between items-center">
                  <span className="text-sm capitalize">{stat}</span>
                  <div className="flex items-center gap-1">
                    {[...Array(value)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Adoption */}
          <div className="space-y-3">
            <input
              type="text"
              value={petName}
              onChange={(e) => setPetName(e.target.value)}
              placeholder="Give your pet a name..."
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
            
            <div className="flex gap-3">
              <button
                onClick={handleAdoptPet}
                disabled={!petName.trim()}
                className="flex-1 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg py-3 font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
              >
                <Download className="w-5 h-5" />
                Adopt Pet ($0.001)
              </button>
              
              <button
                onClick={generatePet}
                className="px-4 py-3 border border-purple-300 text-purple-600 rounded-lg hover:bg-purple-50"
              >
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetDesignStudio;