import { GameSave, Task, Position } from '../types';
import { PROMOTION_REQUIREMENTS } from './constants';

export function calculatePromotion(game: GameSave): Position | null {
  // Sort requirements by difficulty (highest position first)
  const sortedRequirements = [...PROMOTION_REQUIREMENTS].reverse();

  for (const req of sortedRequirements) {
    if (game.support >= req.support &&
        game.trust >= req.trust &&
        (!req.organize_ability || game.organize_ability >= req.organize_ability) &&
        (!req.communicate_ability || game.communicate_ability >= req.communicate_ability) &&
        (!req.responsibility || game.responsibility >= req.responsibility)) {
      
      // Additional logic for "other" requirements would go here
      // For simplicity, we are checking numeric stats primarily
      
      // Check if this position is higher than current
      if (isPositionHigher(req.position, game.current_position as Position)) {
        return req.position;
      }
    }
  }
  return null;
}

const POSITION_RANKS: Position[] = [
  '普通成员', '副组级', '正组级', '副科级', '正科级', 
  '副委级', '正委级', '副班级', '正班级'
];

function isPositionHigher(newPos: Position, currentPos: Position): boolean {
  const newIndex = POSITION_RANKS.indexOf(newPos);
  const currentIndex = POSITION_RANKS.indexOf(currentPos);
  return newIndex > currentIndex;
}

export function canExecuteTask(game: GameSave, task: Task): boolean {
  if (game.energy < task.energy_cost) return false;
  
  if (task.requirements) {
    if (task.requirements.score && game.score < task.requirements.score) return false;
    // Check other requirements
  }
  
  return true;
}
