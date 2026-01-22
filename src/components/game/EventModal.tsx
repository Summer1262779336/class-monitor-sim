import { Dialog } from '@headlessui/react';
import { useGameStore } from '../../stores/gameStore';
import { EventOption, GameSave } from '../../types';

export default function EventModal() {
  const { currentEvent, clearEvent, updateStats, currentGame } = useGameStore();

  if (!currentEvent || !currentGame) return null;

  const handleOptionClick = (option: EventOption) => {
    // Apply effects
    if (option.effects) {
        const newStats: Partial<GameSave> = {};
        if (option.effects.energy) newStats.energy = currentGame.energy + option.effects.energy;
        if (option.effects.score) newStats.score = currentGame.score + option.effects.score;
        if (option.effects.support) newStats.support = currentGame.support + option.effects.support;
        if (option.effects.trust) newStats.trust = currentGame.trust + option.effects.trust;
        if (option.effects.points) newStats.points = currentGame.points + option.effects.points;
        // ... handle other stats
        
        updateStats(newStats);
    }
    
    // TODO: Show outcome feedback
    
    clearEvent();
  };

  return (
    <Dialog open={!!currentEvent} onClose={() => {}} className="relative z-50">
      <div className="fixed inset-0 bg-black/30" aria-hidden="true" />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <Dialog.Panel className="w-full max-w-md rounded bg-white p-6 shadow-xl">
          <Dialog.Title className="text-lg font-bold text-gray-900 mb-2">
            {currentEvent.event_data.title}
          </Dialog.Title>
          <Dialog.Description className="text-gray-600 mb-6">
            {currentEvent.event_data.description}
          </Dialog.Description>

          <div className="space-y-3">
            {currentEvent.event_data.options.map((option) => (
              <button
                key={option.id}
                onClick={() => handleOptionClick(option)}
                className="w-full text-left p-3 border rounded hover:bg-gray-50 transition-colors"
              >
                <div className="font-medium">{option.text}</div>
                {/* Show costs/requirements hint if needed */}
              </button>
            ))}
          </div>
        </Dialog.Panel>
      </div>
    </Dialog>
  );
}
