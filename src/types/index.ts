export interface Player {
  id: string;
  email?: string;
  nickname: string;
  created_at: string;
  last_login: string;
}

export interface GameSave {
  id: string;
  player_id: string;
  character_name: string;
  score: number;
  energy: number;
  support: number;
  trust: number;
  organize_ability: number;
  communicate_ability: number;
  responsibility: number;
  points: number;
  mistakes: number;
  current_position: string;
  game_quarter: number;
  is_active: boolean;
  game_state: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface GameEvent {
  id: string;
  save_id: string;
  event_type: string;
  event_id: string;
  event_data: {
    title: string;
    description: string;
    options: EventOption[];
  };
  choice_made?: string;
  outcome?: unknown;
  occurred_at: string;
}

export interface EventOption {
  id: string;
  text: string;
  requirements?: {
    score?: number;
    energy?: number;
    support?: number;
    trust?: number;
    organize_ability?: number;
    communicate_ability?: number;
    responsibility?: number;
    position?: string;
  };
  cost?: {
    energy?: number;
  };
  effects?: {
    score?: number;
    energy?: number;
    support?: number;
    trust?: number;
    organize_ability?: number;
    communicate_ability?: number;
    responsibility?: number;
    mistakes?: number;
  };
}

export interface Task {
  id: string;
  type: string;
  name: string;
  description: string;
  energy_cost: number;
  requirements?: {
    position?: string[];
    score?: number;
    organize_ability?: number;
    communicate_ability?: number;
    responsibility?: number;
  };
  rewards: {
    score?: number;
    support?: number;
    trust?: number;
    organize_ability?: number;
    communicate_ability?: number;
    responsibility?: number;
  };
  cooldown?: number; // In game days or turns
  execution_stage?: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Daily' | 'Weekly' | 'Monthly' | 'Any';
}

export type Position = 
  | '普通成员' 
  | '副组级' 
  | '正组级' 
  | '副科级' 
  | '正科级' 
  | '副委级' 
  | '正委级' 
  | '副班级' 
  | '正班级';

export interface PromotionRequirement {
  position: Position;
  organize_ability?: number;
  communicate_ability?: number;
  responsibility?: number;
  support: number;
  trust: number;
  score?: number;
  other?: string;
}
