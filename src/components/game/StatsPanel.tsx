import { useGameStore } from '../../stores/gameStore';
import ProgressBar from '../ui/ProgressBar';

export default function StatsPanel() {
  const { currentGame } = useGameStore();

  if (!currentGame) return <div className="p-4">Loading...</div>;

  return (
    <div className="bg-white p-4 md:p-6 rounded-xl shadow-sm space-y-4 md:space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <h3 className="font-bold text-gray-400 text-xs md:text-sm uppercase tracking-wide">核心资源 (CORE RESOURCES)</h3>
      </div>
      
      <div className="space-y-3 md:space-y-5">
        <ProgressBar 
          label="学业成绩 (Score)" 
          value={currentGame.score} 
          max={100} 
          color={currentGame.score <= 60 ? "red" : "blue"}
          icon={currentGame.score <= 60 ? "⚠️" : "📚"}
        />
        {currentGame.score <= 70 && currentGame.score > 60 && (
            <p className="text-xs text-red-500 font-bold -mt-3 text-right">⚠️ 成绩偏低，请注意补习！(临界值: 60)</p>
        )}

        <ProgressBar 
          label="精力值 (Energy)" 
          value={currentGame.energy} 
          max={100} 
          color={currentGame.energy <= 20 ? "red" : "green"}
          icon={currentGame.energy <= 20 ? "🚑" : "🔋"}
        />
        {currentGame.energy <= 30 && currentGame.energy > 0 && (
            <p className="text-xs text-red-500 font-bold -mt-3 text-right">⚠️ 精力不足，请休息！</p>
        )}

        <ProgressBar 
          label="同学支持 (Support)" 
          value={currentGame.support} 
          max={100} 
          color={currentGame.support <= 30 ? "red" : "teal"}
          icon={currentGame.support <= 30 ? "💔" : "🤝"}
        />
        {currentGame.support <= 40 && currentGame.support > 30 && (
            <p className="text-xs text-red-500 font-bold -mt-3 text-right">⚠️ 支持率告急！(临界值: 30)</p>
        )}

        <ProgressBar 
          label="老师信任 (Trust)" 
          value={currentGame.trust} 
          max={100} 
          color="purple" 
          icon="👨‍🏫"
        />
        
        {/* Ability Section - Now as Progress Bars to match the style */}
        <ProgressBar 
          label="组织能力 (Organize)" 
          value={currentGame.organize_ability} 
          max={100} 
          color="cyan" 
          icon="📊"
        />
        <ProgressBar 
          label="沟通能力 (Communicate)" 
          value={currentGame.communicate_ability} 
          max={100} 
          color="magenta" 
          icon="💬"
        />
        <ProgressBar 
          label="责任感 (Responsibility)" 
          value={currentGame.responsibility} 
          max={100} 
          color="orange" 
          icon="🛡️"
        />
      </div>
    </div>
  );
}
