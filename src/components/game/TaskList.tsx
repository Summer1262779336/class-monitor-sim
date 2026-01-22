import { COMMON_TASKS } from '../../utils/constants';
import { useGameStore } from '../../stores/gameStore';
import { canExecuteTask } from '../../utils/gameLogic';
import clsx from 'clsx';
import { Task } from '../../types';

export default function TaskList() {
  const { currentGame, updateStats, pendingEvents, actionPoints, decrementActionPoints, completedTasks } = useGameStore();

  const handleTaskClick = (task: Task) => {
    if (!currentGame || !canExecuteTask(currentGame, task)) return;
    
    // Check if task already completed in this quarter
    if (completedTasks.includes(task.id)) {
        return; // UI should be disabled, but double check here
    }

    // Check if there are pending events
    if (pendingEvents.length > 0) {
        alert("请先处理完所有季度待办消息！");
        return;
    }

    // Check action points
    if (actionPoints <= 0) {
        alert("本季度行动次数已用完！请推进到下一季度。");
        return;
    }

    // Try to decrement action points and track task ID
    if (!decrementActionPoints(task.id)) return;

    // Deduct energy (cost) and Add energy (reward)
    const energyChange = (task.rewards.energy || 0) - task.energy_cost;
    const newEnergy = currentGame.energy + energyChange;
    
    // Add rewards (simple version)
    const newStats = {
      energy: Math.min(100, newEnergy),
      score: Math.min(100, currentGame.score + (task.rewards.score || 0)),
      support: Math.min(100, currentGame.support + (task.rewards.support || 0)),
      trust: Math.min(100, currentGame.trust + (task.rewards.trust || 0)),
      organize_ability: Math.min(100, currentGame.organize_ability + (task.rewards.organize_ability || 0)),
      communicate_ability: Math.min(100, currentGame.communicate_ability + (task.rewards.communicate_ability || 0)),
      responsibility: Math.min(100, currentGame.responsibility + (task.rewards.responsibility || 0)),
    };

    updateStats(newStats);
  };

  if (!currentGame) return null;

  const isLocked = pendingEvents.length > 0;
  const isOutOfMoves = actionPoints <= 0;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="w-1 h-4 bg-blue-600 rounded-full"></div>
        <h3 className="font-bold text-gray-800 text-base md:text-lg">本月行动</h3>
        <span className="bg-blue-100 text-blue-600 text-[10px] md:text-xs px-2 py-0.5 rounded-full font-medium">?</span>
        <div className="ml-auto text-sm text-gray-500 flex items-center gap-1">
            {isLocked ? (
                 <span className="text-red-500 font-bold text-xs flex items-center gap-1">
                    ⚠️ <span className="hidden md:inline">检测到紧急未读消息（{pendingEvents.length}），请先回复后再执行本月行动</span>
                    <span className="md:hidden">未读消息 ({pendingEvents.length})</span>
                 </span>
            ) : (
                <>
                    <span className="text-xs md:text-sm">行动点:</span>
                    <div className="flex gap-1">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full ${i < actionPoints ? 'bg-yellow-400' : 'bg-gray-200'}`}></div>
                        ))}
                    </div>
                </>
            )}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {COMMON_TASKS.map((task) => {
          const isCompleted = completedTasks.includes(task.id);
          const canDo = canExecuteTask(currentGame, task) && !isLocked && !isOutOfMoves && !isCompleted;
          return (
            <button
              key={task.id}
              onClick={() => handleTaskClick(task)}
              disabled={!canDo}
              className={clsx(
                "relative text-left bg-white p-3 md:p-4 rounded-xl shadow-sm border border-transparent transition-all",
                canDo 
                  ? "hover:shadow-md hover:border-blue-100 cursor-pointer active:scale-[0.98]" 
                  : "opacity-60 cursor-not-allowed grayscale-[0.5]"
              )}
            >
              {/* Energy Badge Removed */}
              {(task.energy_cost > 0 || (task.rewards.energy && task.rewards.energy > 0)) && (
                <div className="absolute top-3 right-3 bg-blue-50 text-blue-600 text-[10px] md:text-xs font-bold px-1.5 py-0.5 md:px-2 md:py-1 rounded-md">
                    {task.energy_cost > 0 ? `-${task.energy_cost}` : `+${task.rewards.energy || 0}`}
                </div>
              )}
              
              <div className="flex items-start gap-3 mb-2 md:mb-3">
                <div className="w-8 h-8 md:w-10 md:h-10 rounded-lg bg-indigo-50 flex items-center justify-center text-lg md:text-xl shrink-0">
                    {/* Simple icon mapping based on task name */}
                    {task.name.includes('值日') ? '🧹' : 
                     task.name.includes('黑板') ? '🧽' :
                     task.name.includes('解题') ? '✏️' :
                     task.name.includes('捐书') ? '📚' :
                     task.name.includes('发言') ? '🙋‍♂️' :
                     task.name.includes('举报') ? '🗣️' : 
                     task.name.includes('小憩') ? '💤' :
                     task.name.includes('零食') ? '🍪' :
                     task.name.includes('游戏') ? '🎮' : '📌'}
                </div>
                <div>
                    <div className="font-bold text-gray-800 text-sm md:text-base">{task.name}</div>
                    <div className="text-[10px] md:text-xs text-gray-400 mt-0.5 line-clamp-1">{task.description}</div>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 md:gap-2">
                 {isCompleted && (
                    <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-bold bg-gray-200 text-gray-600 border border-gray-300">
                        ✅ 本月已参与过
                    </span>
                 )}
                 {/* Energy Tag Removed */}
                 {(task.energy_cost > 0 || (task.rewards.energy && task.rewards.energy > 0)) && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.energy_cost > 0 
                            ? "bg-red-50 text-red-600 border-red-100" 
                            : "bg-green-50 text-green-600 border-green-100"
                    )}>
                        精力 {task.energy_cost > 0 ? `-${task.energy_cost}` : `+${task.rewards.energy || 0}`}
                    </span>
                 )}
                 
                 {task.rewards.score !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.score > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        成绩 {task.rewards.score > 0 ? `+${task.rewards.score}` : task.rewards.score}
                    </span>
                 )}
                 {task.rewards.support !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.support > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        支持 {task.rewards.support > 0 ? `+${task.rewards.support}` : task.rewards.support}
                    </span>
                 )}
                 {task.rewards.trust !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.trust > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        信任 {task.rewards.trust > 0 ? `+${task.rewards.trust}` : task.rewards.trust}
                    </span>
                 )}
                 {task.rewards.responsibility !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.responsibility > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        责任 {task.rewards.responsibility > 0 ? `+${task.rewards.responsibility}` : task.rewards.responsibility}
                    </span>
                 )}
                 {task.rewards.communicate_ability !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.communicate_ability > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        沟通 {task.rewards.communicate_ability > 0 ? `+${task.rewards.communicate_ability}` : task.rewards.communicate_ability}
                    </span>
                 )}
                 {task.rewards.organize_ability !== undefined && (
                    <span className={clsx(
                        "inline-flex items-center px-1.5 py-0.5 rounded text-[10px] font-medium border",
                        task.rewards.organize_ability > 0 
                            ? "bg-green-50 text-green-600 border-green-100" 
                            : "bg-red-50 text-red-600 border-red-100"
                     )}>
                        组织 {task.rewards.organize_ability > 0 ? `+${task.rewards.organize_ability}` : task.rewards.organize_ability}
                    </span>
                 )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
