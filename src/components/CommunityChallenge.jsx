import React, { useState } from 'react';
import { Users, Target, Trophy, Clock, Heart } from 'lucide-react';
import ChallengeCard from './ChallengeCard';
import ProgressTracker from './ProgressTracker';

const CommunityChallenge = ({ userPets }) => {
  const [selectedChallenge, setSelectedChallenge] = useState(null);
  const [userContribution, setUserContribution] = useState(0);

  // Mock challenge data
  const activeChallenges = [
    {
      challengeId: '1',
      name: 'Community Care Challenge',
      description: 'Feed your virtual pets with unique AI-generated traits',
      goal: 1000,
      currentProgress: 672,
      reward: 'Rare Trait Pack',
      status: 'active',
      participants: 234,
      timeLeft: '2 days',
      userContribution: 12
    },
    {
      challengeId: '2',
      name: 'Friendship Festival',
      description: 'Help pets make new friends across the community',
      goal: 500,
      currentProgress: 156,
      reward: 'Cosmic Crown',
      status: 'active',
      participants: 89,
      timeLeft: '5 days',
      userContribution: 3
    }
  ];

  const completedChallenges = [
    {
      challengeId: '3',
      name: 'Spring Cleaning',
      description: 'Help pets clean up their virtual spaces',
      goal: 800,
      currentProgress: 800,
      reward: 'Sparkle Brush',
      status: 'completed',
      participants: 156
    }
  ];

  const handleContribute = (challengeId) => {
    if (userPets.length === 0) {
      alert('You need at least one pet to participate in challenges!');
      return;
    }

    // Mock contribution logic
    const challenge = activeChallenges.find(c => c.challengeId === challengeId);
    if (challenge) {
      challenge.currentProgress += 1;
      challenge.userContribution += 1;
      setUserContribution(prev => prev + 1);
      
      if (challenge.currentProgress >= challenge.goal) {
        challenge.status = 'completed';
        alert(`🎉 Challenge "${challenge.name}" completed! Rewards distributed to all participants.`);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-2xl font-bold mb-2">Community Challenges</h2>
        <p className="text-text-secondary">
          Work together to complete challenges and earn rewards
        </p>
      </div>

      {/* Community Stats */}
      <div className="bg-white rounded-lg shadow-card p-6">
        <h3 className="font-semibold mb-4">Community Stats</h3>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">2.4k</div>
            <div className="text-sm text-text-secondary">Active Players</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">847</div>
            <div className="text-sm text-text-secondary">Pets Cared For</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary">15</div>
            <div className="text-sm text-text-secondary">Challenges Done</div>
          </div>
        </div>
      </div>

      {/* Active Challenges */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Active Challenges</h3>
        <div className="space-y-4">
          {activeChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.challengeId}
              challenge={challenge}
              variant="active"
              onContribute={() => handleContribute(challenge.challengeId)}
            />
          ))}
        </div>
      </div>

      {/* Completed Challenges */}
      <div>
        <h3 className="font-semibold text-lg mb-4">Recently Completed</h3>
        <div className="space-y-4">
          {completedChallenges.map((challenge) => (
            <ChallengeCard
              key={challenge.challengeId}
              challenge={challenge}
              variant="completed"
            />
          ))}
        </div>
      </div>

      {/* Featured Challenge Detail */}
      {activeChallenges.length > 0 && (
        <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-6 text-white">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Heart className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold mb-2">{activeChallenges[0].name}</h3>
            <p className="text-white/90 text-sm mb-4">
              {activeChallenges[0].description}
            </p>
          </div>

          <ProgressTracker
            current={activeChallenges[0].currentProgress}
            goal={activeChallenges[0].goal}
            variant="ring"
            className="mb-6"
          />

          <div className="text-center">
            <button
              onClick={() => handleContribute(activeChallenges[0].challengeId)}
              className="bg-white text-purple-600 px-6 py-3 rounded-lg font-semibold hover:bg-white/90 transition-colors"
            >
              Feed • Play • Care Challenge
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CommunityChallenge;