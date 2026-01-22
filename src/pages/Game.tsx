import { useEffect, useState, Fragment } from 'react';
import { useGameStore } from '../stores/gameStore';
import { useUserStore } from '../stores/userStore';
import StatsPanel from '../components/game/StatsPanel';
import TaskList from '../components/game/TaskList';
import EventModal from '../components/game/EventModal';
import GameRules from '../components/game/GameRules';
import QuarterDecisionModal from '../components/game/QuarterDecisionModal';
import { GameSave } from '../types';
import { Dialog, Transition } from '@headlessui/react';
import { getGameTime } from '../utils/timeUtils';

import { useNavigate } from 'react-router-dom';
import { POSITION_MAPPING } from '../utils/constants';

export default function Game() {
  const navigate = useNavigate();
  const { 
    currentGame, 
    setCurrentGame, 
    saveToCloud, 
    isLoading, 
    advanceQuarter, 
    showQuarterDecision, 
    setShowQuarterDecision, 
    pendingEvents,
    isGameOver,
    gameOverReason,
    restartGame,
    isPromotion,
    promotionPosition,
    clearPromotion
  } = useGameStore();
  const { isAuthenticated } = useUserStore();
  const [showRules, setShowRules] = useState(false);
  const [showConfirmNext, setShowConfirmNext] = useState(false);

  useEffect(() => {
    if (!currentGame) {
      // Initialize mock game data for testing
      const mockGame: GameSave = {
        id: 'mock-id',
        player_id: 'mock-player',
        character_name: '张三',
        score: 75,
        energy: 80,
        support: 50,
        trust: 60,
        organize_ability: 40,
        communicate_ability: 50,
        responsibility: 45,
        points: 0,
        mistakes: 0,
        current_position: '普通成员',
        game_quarter: 1,
        is_active: true,
        game_state: {},
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setCurrentGame(mockGame);
    }
  }, [currentGame, setCurrentGame]);

  if (!currentGame) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  const gameTime = getGameTime(currentGame.game_quarter);

  const getPositionLabel = (position: string) => {
      const mapping = POSITION_MAPPING[position];
      if (!mapping) return { label: position, icon: '🌱' };
      
      // Randomly select a subject for "副科级"
      if (position === '副科级') {
          const subjects = ['语文', '数学', '英语', '物理', '化学', '生物', '历史', '地理', '政治'];
          const randomSubject = subjects[Math.floor(Math.random() * subjects.length)];
          return { ...mapping, label: `${randomSubject}课代表` };
      }
      
      return mapping;
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4 pb-28">
      <EventModal />
      <GameRules isOpen={showRules} onClose={() => setShowRules(false)} />
      <QuarterDecisionModal />
      
      {/* Confirmation Modal for Next Month */}
      <Transition appear show={showConfirmNext} as={Fragment}>
        <Dialog as="div" className="relative z-[100]" onClose={() => setShowConfirmNext(false)}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/40 backdrop-blur-sm" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto z-[101]">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <Dialog.Title
                    as="h3"
                    className="text-lg font-medium leading-6 text-gray-900"
                  >
                    准备进入下个月？
                  </Dialog.Title>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      这将结算本月的各项数值变化，并开始新的一个月。确定要继续吗？
                    </p>
                  </div>

                  <div className="mt-4 flex gap-3 justify-end">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-gray-100 px-4 py-2 text-sm font-medium text-gray-900 hover:bg-gray-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-gray-500 focus-visible:ring-offset-2"
                      onClick={() => setShowConfirmNext(false)}
                    >
                      再等等
                    </button>
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-md border border-transparent bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                      onClick={() => {
                        advanceQuarter();
                        setShowConfirmNext(false);
                      }}
                    >
                      确定进入
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* Promotion Modal - Only shows when isPromotion is true */}
      <Transition appear show={isPromotion} as={Fragment}>
        <Dialog as="div" className="relative z-[150]" onClose={() => {
            // Prevent closing by clicking backdrop to ensure user sees the promotion
            // clearPromotion(); 
        }}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black/60 backdrop-blur-md" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto z-[151]">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-500"
                enterFrom="opacity-0 scale-95 translate-y-10"
                enterTo="opacity-100 scale-100 translate-y-0"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-lg transform overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-500 to-orange-600 p-8 text-center align-middle shadow-2xl transition-all border border-yellow-300/50 relative">
                  <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-lg animate-bounce">
                    <span className="text-5xl">🎉</span>
                  </div>
                  
                  <Dialog.Title
                    as="h3"
                    className="text-3xl font-bold leading-6 text-white mb-2"
                  >
                    恭喜晋升！
                  </Dialog.Title>
                  
                  <div className="mt-4 mb-8">
                    <p className="text-lg text-yellow-50 font-medium leading-relaxed">
                      经过不懈努力，你的能力得到了大家的认可。<br/>
                      现正式任命你为：
                    </p>
                    <div className="mt-4 text-4xl font-black text-white drop-shadow-md flex flex-col items-center gap-3">
                        {(() => {
                            // Only show if we actually have a promotion position
                            if (promotionPosition) {
                                const info = getPositionLabel(promotionPosition);
                                return (
                                    <div className="text-xl text-yellow-100 font-bold bg-white/20 px-4 py-1.5 rounded-full border border-white/30 backdrop-blur-sm">
                                        {info.icon} {info.label}
                                    </div>
                                );
                            }
                            return null;
                        })()}
                    </div>
                  </div>

                  <div className="flex justify-center relative z-50">
                    <button
                      type="button"
                      className="inline-flex justify-center rounded-xl bg-white px-8 py-3 text-base font-bold text-orange-600 hover:bg-yellow-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-orange-600 transition-all shadow-lg active:scale-95 cursor-pointer"
                      onClick={(e) => {
                          e.stopPropagation();
                          e.preventDefault();
                          clearPromotion();
                      }}
                    >
                      太棒了！
                    </button>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>

      {/* ... existing code ... */}

      <header className="bg-white shadow-sm rounded-lg p-3 md:p-4 mb-4 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div className="w-full md:w-auto flex justify-between items-center">
            <div>
                <h2 className="text-lg md:text-xl font-bold text-gray-800">游戏主界面</h2>
                <div className="text-xs md:text-sm text-gray-500 mt-1 flex items-center gap-2">
                    <span>{currentGame.character_name}</span>
                    <span className="text-gray-300">|</span>
                    <div className="flex items-center gap-1 bg-gray-100 px-2 py-0.5 rounded-full border border-gray-200">
                        {(() => {
                            const info = getPositionLabel(currentGame.current_position);
                            return (
                                <>
                                    <span>{info.icon}</span>
                                    <span className="font-medium text-gray-700">
                                        {info.label}
                                    </span>
                                </>
                            );
                        })()}
                    </div>
                </div>
            </div>
            {/* Mobile Save Button (Top Right) */}
            <div className="md:hidden">
                 {isAuthenticated && (
                    <button 
                        onClick={() => saveToCloud()}
                        disabled={isLoading}
                        className="text-xs bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 disabled:opacity-50"
                    >
                        {isLoading ? '...' : '保存'}
                    </button>
                )}
            </div>
        </div>
        
        <div className="w-full md:w-auto flex items-center justify-between md:justify-end space-x-2 md:space-x-4 bg-gray-50 md:bg-transparent p-2 md:p-0 rounded-lg">
            <div className="text-xs md:text-sm font-medium bg-blue-50 text-blue-600 px-2 md:px-3 py-1 rounded-full whitespace-nowrap">
                {gameTime.grade}年级 {gameTime.semesterName} {gameTime.monthName}
            </div>
            
            <div className="flex items-center gap-2">
                <button
                    onClick={() => setShowRules(true)}
                    className="text-xs md:text-sm bg-white border border-gray-300 text-gray-700 px-2 md:px-3 py-1 md:py-1.5 rounded hover:bg-gray-50 flex items-center gap-1 whitespace-nowrap"
                >
                    <span>📜</span> 规则
                </button>
                {isAuthenticated && (
                    <button 
                        onClick={() => saveToCloud()}
                        disabled={isLoading}
                        className="hidden md:block text-sm bg-indigo-600 text-white px-3 py-1.5 rounded hover:bg-indigo-700 disabled:opacity-50 whitespace-nowrap"
                    >
                        {isLoading ? '保存中...' : '保存存档'}
                    </button>
                )}
            </div>
        </div>
      </header>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Main Action Area */}
        <div className="md:col-span-2 space-y-4">
          <TaskList />
        </div>

        {/* Stats Panel */}
        <StatsPanel />
      </div>

      {/* Floating Decision Button */}
      <button 
        onClick={() => setShowQuarterDecision(true)}
        className="fixed bottom-28 right-4 z-20 w-16 h-16 bg-green-500 rounded-full shadow-lg flex items-center justify-center text-white hover:bg-green-600 transition-all hover:scale-105 active:scale-95"
      >
        {pendingEvents.length > 0 && (
            <span className="absolute -top-1 -right-1 w-6 h-6 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-xs font-bold animate-bounce">
                {pendingEvents.length}
            </span>
        )}
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="currentColor" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zM6 9h12v2H6V9zm8 5H6v-2h8v2zm4-6H6V6h12v2z"/>
        </svg>
      </button>

      {/* Advance Quarter Banner - Fixed Bottom */}
      <div className="fixed bottom-0 left-0 right-0 p-3 md:p-4 z-[90] flex justify-center pointer-events-none">
        <div className="w-full max-w-3xl pointer-events-auto bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl shadow-lg p-3 md:p-4 flex items-center justify-between text-white relative">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="bg-white/20 p-2 md:p-2.5 rounded-lg backdrop-blur-sm shrink-0">
                <span className="text-xl md:text-2xl">🗓️</span>
              </div>
              <div>
                <h3 className="text-base md:text-lg font-bold leading-tight">进入下个月</h3>
                <p className="text-xs md:text-sm text-blue-100 opacity-90 mt-0.5">
                    {gameTime.isHolidayNext ? "即将开始假期" : "结算收益，推进时间"}
                </p>
              </div>
            </div>
            
            <button 
                onClick={() => {
                    if (pendingEvents.length > 0) {
                        setShowQuarterDecision(true);
                    } else {
                        setShowConfirmNext(true);
                    }
                }}
                className={`w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-sm transition-all active:scale-95 shadow-sm ${
                    pendingEvents.length > 0 
                    ? 'bg-red-500 hover:bg-red-600 text-white cursor-pointer animate-pulse ring-2 ring-red-300' 
                    : 'bg-white/20 hover:bg-white/30 text-white cursor-pointer'
                }`}
            >
                {pendingEvents.length > 0 ? (
                    <span className="font-bold text-lg">!</span>
                ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                )}
            </button>
        </div>
      </div>
    </div>
  );
}
