import { Dialog, Transition } from '@headlessui/react';
import { Fragment, useState } from 'react';
import { useGameStore } from '../../stores/gameStore';
import { QuarterEventOption } from '../../types/events';

export default function QuarterDecisionModal() {
  const { showQuarterDecision, handleQuarterDecision, setShowQuarterDecision, pendingEvents, eventHistory } = useGameStore();
  const [historyIndex, setHistoryIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<QuarterEventOption | null>(null);
  
  // Logic: 
  // If pendingEvents > 0, show the first pending event to handle.
  // If pendingEvents == 0, show the history of handled events for this quarter.
  
  const isHandlingEvents = pendingEvents.length > 0;
  const displayEvent = isHandlingEvents ? pendingEvents[0] : null;

  const colorMap = {
      blue: { border: 'border-blue-500', bg: 'bg-blue-50', text: 'text-blue-600', icon: '👍' },
      red: { border: 'border-red-500', bg: 'bg-red-50', text: 'text-red-600', icon: '💀' },
      orange: { border: 'border-orange-500', bg: 'bg-orange-50', text: 'text-orange-600', icon: '⚠️' }
  };

  const handlePrevHistory = () => {
    setHistoryIndex(prev => Math.max(0, prev - 1));
  };

  const handleNextHistory = () => {
    setHistoryIndex(prev => Math.min(eventHistory.length - 1, prev + 1));
  };

  const handleOptionClick = (opt: QuarterEventOption) => {
      setSelectedOption(opt);
  };

  const handleNextEvent = () => {
      if (selectedOption) {
          handleQuarterDecision(selectedOption);
          setSelectedOption(null);
      }
  };
  
  // Current item to display in history mode
  const historyItem = !isHandlingEvents && eventHistory.length > 0 ? eventHistory[historyIndex] : null;

  // Render Stats Effects Helper
  const renderEffects = (effects: Record<string, number | undefined>) => {
      return (
          <div className="flex flex-wrap gap-2 justify-center mt-2">
              {Object.entries(effects).map(([key, value]) => {
                  if (!value) return null;
                  const labelMap: Record<string, string> = {
                      score: '学业', energy: '精力', support: '支持', trust: '信任',
                      organize_ability: '组织', communicate_ability: '沟通', responsibility: '责任'
                  };
                  return (
                      <span key={key} className="bg-gray-100 text-gray-500 text-xs px-2 py-1 rounded-full">
                          {labelMap[key] || key} {value > 0 ? `+${value}` : value}
                      </span>
                  );
              })}
          </div>
      );
  };

  return (
    <Transition appear show={showQuarterDecision} as={Fragment}>
      <Dialog as="div" className="relative z-[100]" onClose={() => !selectedOption && setShowQuarterDecision(false)}>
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
              <Dialog.Panel className="w-full max-w-md transform overflow-hidden rounded-2xl bg-gray-50 text-left align-middle shadow-xl transition-all flex flex-col max-h-[85vh]">
                
                {/* Header */}
                <div className="bg-white p-4 flex justify-between items-center shadow-sm z-10 border-b">
                    <div className="font-bold text-gray-800 text-lg">
                        {isHandlingEvents ? displayEvent?.sender : (historyItem ? historyItem.event.sender : "本月事件回顾")}
                    </div>
                    {!selectedOption && (
                        <button onClick={() => setShowQuarterDecision(false)} className="text-gray-400 hover:text-gray-600">
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                        </button>
                    )}
                </div>

                {/* Content */}
                <div className="flex-1 overflow-y-auto p-4 space-y-6 bg-gray-100 relative">
                    
                    {isHandlingEvents && displayEvent ? (
                        selectedOption ? (
                            // Showing Result of Selection (Conversation View)
                            <div className="space-y-4">
                                {/* Sender Msg */}
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 border border-gray-100">
                                        {displayEvent.avatar}
                                    </div>
                                    <div className="space-y-1 max-w-[85%]">
                                        <span className="text-xs text-gray-500 ml-1">{displayEvent.role}</span>
                                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-gray-800 text-base leading-relaxed border border-gray-100">
                                            {displayEvent.message}
                                        </div>
                                    </div>
                                </div>

                                {/* My Reply */}
                                <div className="flex gap-3 flex-row-reverse">
                                    <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-2xl shrink-0 border border-indigo-50">
                                        🤔
                                    </div>
                                    <div className="space-y-1 max-w-[85%]">
                                        <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-sm text-white text-base leading-relaxed">
                                            {selectedOption.text}
                                        </div>
                                    </div>
                                </div>

                                {/* Sender Follow-up Reply */}
                                {selectedOption.reply && (
                                    <div className="flex gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 border border-gray-100">
                                            {displayEvent.avatar}
                                        </div>
                                        <div className="space-y-1 max-w-[85%]">
                                            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-gray-800 text-base leading-relaxed border border-gray-100">
                                                {selectedOption.reply}
                                            </div>
                                            {/* Stats Changes Pill */}
                                            {renderEffects(selectedOption.effects)}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            // Active Event Handling Mode - Selection
                            <>
                                <div className="flex gap-3">
                                    <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 border border-gray-100">
                                        {displayEvent.avatar}
                                    </div>
                                    <div className="space-y-1 max-w-[85%]">
                                        <span className="text-xs text-gray-500 ml-1">{displayEvent.role}</span>
                                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-gray-800 text-base leading-relaxed border border-gray-100">
                                            {displayEvent.message}
                                        </div>
                                    </div>
                                </div>
                                
                                <div className="relative flex py-2 items-center">
                                    <div className="flex-grow border-t border-gray-300"></div>
                                    <span className="flex-shrink-0 mx-4 text-gray-400 text-xs font-medium">请选择回复</span>
                                    <div className="flex-grow border-t border-gray-300"></div>
                                </div>

                                <div className="space-y-3">
                                    {displayEvent.options.map((opt, idx) => {
                                        const theme = colorMap[opt.tagColor] || colorMap.blue;
                                        return (
                                            <button 
                                                key={idx}
                                                onClick={() => handleOptionClick(opt)}
                                                className={`w-full bg-white p-4 rounded-xl shadow-sm border border-transparent hover:border-blue-400 hover:shadow-md transition-all text-left group relative overflow-hidden`}
                                            >
                                                <div className="flex justify-between items-center gap-4">
                                                    <div className="font-medium text-gray-800 text-base group-hover:text-blue-700 leading-tight">
                                                        {opt.text}
                                                    </div>
                                                    <div className={`flex flex-col items-end shrink-0 ${theme.text}`}>
                                                        <div className="flex items-center gap-1 text-xs font-bold whitespace-nowrap bg-gray-50 px-2 py-1 rounded-md">
                                                            <span>{theme.icon}</span>
                                                            <span>{opt.tag}</span>
                                                        </div>
                                                    </div>
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>
                            </>
                        )
                    ) : (
                        // History Review Mode - Single Item with Navigation
                        <div className="space-y-6 h-full flex flex-col justify-center">
                            {historyItem ? (
                                <>
                                    {/* Question */}
                                    <div className="flex gap-3">
                                        <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 border border-gray-100 opacity-80">
                                            {historyItem.event.avatar}
                                        </div>
                                        <div className="space-y-1 max-w-[90%]">
                                            <div className="text-xs text-gray-400 ml-1">{historyItem.event.sender}</div>
                                            <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-gray-600 text-base border border-gray-100">
                                                {historyItem.event.message}
                                            </div>
                                        </div>
                                    </div>
                                    
                                    {/* Answer */}
                                    <div className="flex gap-3 flex-row-reverse">
                                        <div className="w-10 h-10 rounded-full bg-indigo-100 flex items-center justify-center text-2xl shrink-0 border border-indigo-50">
                                            🤔
                                        </div>
                                        <div className="space-y-1 max-w-[90%] flex flex-col items-end">
                                            <div className="text-xs text-gray-400 mr-1">我的决策</div>
                                            <div className="bg-blue-600 p-4 rounded-2xl rounded-tr-none shadow-sm text-white text-base">
                                                {historyItem.choice.text}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Sender Follow-up in History */}
                                    {historyItem.choice.reply && (
                                        <div className="flex gap-3">
                                            <div className="w-10 h-10 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 border border-gray-100 opacity-80">
                                                {historyItem.event.avatar}
                                            </div>
                                            <div className="space-y-1 max-w-[90%]">
                                                <div className="text-xs text-gray-400 ml-1">回应</div>
                                                <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm text-gray-600 text-base border border-gray-100">
                                                    {historyItem.choice.reply}
                                                </div>
                                                {/* Stats Changes Pill in History */}
                                                {renderEffects(historyItem.choice.effects)}
                                            </div>
                                        </div>
                                    )}
                                </>
                            ) : (
                                <div className="text-center py-8 text-gray-400">
                                    本月暂无已处理的事件。
                                </div>
                            )}
                        </div>
                    )}
                </div>
                
                {/* Footer Progress / Navigation */}
                <div className="bg-white p-4 border-t">
                    {isHandlingEvents ? (
                        selectedOption ? (
                            <button 
                                onClick={handleNextEvent}
                                className="w-full bg-slate-900 text-white font-bold py-3.5 rounded-xl hover:bg-slate-800 active:scale-[0.98] transition-all"
                            >
                                下一条 (Next)
                            </button>
                        ) : (
                            <div className="text-center">
                                <span className="text-xs text-gray-400">
                                    剩余待处理事件: <span className="font-bold text-red-500">{pendingEvents.length}</span>
                                </span>
                            </div>
                        )
                    ) : (
                        <div className="flex gap-3">
                             <button 
                                onClick={handlePrevHistory}
                                disabled={historyIndex === 0}
                                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                                    historyIndex === 0 
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'bg-white border-2 border-gray-200 text-gray-700 hover:border-gray-400 active:bg-gray-50'
                                }`}
                            >
                                上一条
                            </button>
                            <button 
                                onClick={handleNextHistory}
                                disabled={historyIndex >= eventHistory.length - 1}
                                className={`flex-1 py-3 rounded-xl font-bold transition-all ${
                                    historyIndex >= eventHistory.length - 1
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'bg-slate-900 text-white hover:bg-slate-800 active:scale-[0.98]'
                                }`}
                            >
                                下一条 (Next)
                            </button>
                        </div>
                    )}
                </div>

              </Dialog.Panel>
            </Transition.Child>
          </div>
        </div>
      </Dialog>
    </Transition>
  );
}
