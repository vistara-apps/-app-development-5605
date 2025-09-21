import React from 'react';
import PetCard from './PetCard';
import { Plus } from 'lucide-react';

const PetCollection = ({ pets }) => {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">My Pet Collection</h2>
        <p className="text-text-secondary">
          Manage and view your beloved AI companions
        </p>
      </div>

      {/* Collection Grid */}
      {pets.length > 0 ? (
        <div className="grid grid-cols-1 gap-4">
          {pets.map((pet) => (
            <PetCard key={pet.petId} pet={pet} variant="large" />
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-10 h-10 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold mb-2">No Pets Yet</h3>
          <p className="text-text-secondary mb-6">
            Start your journey by creating your first AI pet!
          </p>
          <button className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg px-6 py-3 font-semibold">
            Create Your First Pet
          </button>
        </div>
      )}

      {/* Collection Stats */}
      {pets.length > 0 && (
        <div className="bg-white rounded-lg shadow-card p-6">
          <h3 className="font-semibold mb-4">Collection Stats</h3>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">{pets.length}</div>
              <div className="text-sm text-text-secondary">Total Pets</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {Math.max(...pets.map(p => p.level))}
              </div>
              <div className="text-sm text-text-secondary">Highest Level</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">
                {pets.reduce((sum, p) => sum + p.traits.length, 0)}
              </div>
              <div className="text-sm text-text-secondary">Total Traits</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PetCollection;