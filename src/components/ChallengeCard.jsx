import React from 'react';
import { Users, Trophy, Clock, CheckCircle } from 'lucide-react';
import ProgressTracker from './ProgressTracker';

const ChallengeCard = ({ challenge, variant = 'active', onContribute }) => {
  const isActive = variant === 'active';
  const isCompleted = variant === 'completed';

  return (
    <div className={`rounded-lg shadow-card p-6 ${
      isCompleted ? 'bg-green-50 border border-green-200' : 'bg-white'
    }`}>
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <h3 className="font-semibold text-lg">{challenge.name}</h3>
            {isCompleted && <CheckCircle className="w-5 h-5 text-green-500" />}
          </div>
          <p className="text-text-secondary text-sm">{challenge.description}</p>
        </div>
        
        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
          isCompleted ? 'bg-green-100' : 'bg-purple-100'
        }`}>
          {isCompleted ? (
            <Trophy className="w-6 h-6 text-green-600" />
          ) : (
            <Users className="w-6 h-6 text-purple-600" />
          )}
        </div>
      </div>

      {/* Progress */}
      <div className="mb-4">
        <ProgressTracker
          current={challenge.currentProgress}
          goal={challenge.goal}
          variant="bar"
        />
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-sm text-text-secondary mb-4">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{challenge.participants} participants</span>
          </div>
          {challenge.timeLeft && (
            <div className="flex items-center gap-1">
              <Clock className="w-4 h-4" />
              <span>{challenge.timeLeft} left</span>
            </div>
          )}
        </div>
        
        {challenge.userContribution > 0 && (
          <div className="text-purple-600 font-medium">
            You: {challenge.userContribution} contributions
          </div>
        )}
      </div>

      {/* Reward */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-yellow-500" />
          <span className="font-medium text-sm">Reward: {challenge.reward}</span>
        </div>
        
        {isActive && onContribute && (
          <button
            onClick={onContribute}
            className="bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-colors"
          >
            Contribute
          </button>
        )}
      </div>
    </div>
  );
};

export default ChallengeCard;