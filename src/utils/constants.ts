import { PromotionRequirement, Task } from '../types';

export const POSITION_MAPPING: Record<string, { label: string, icon: string }> = {
  '正班级': { label: '班长', icon: '👑' },
  '副班级': { label: '副班长', icon: '⭐' },
  '正委级': { label: '学习/纪律委员', icon: '🥇' },
  '副委级': { label: '文体/宣传委员', icon: '🥈' },
  '正科级': { label: '班主任课代表', icon: '📚' },
  '副科级': { label: '各科课代表', icon: '📖' },
  '正组级': { label: '组长', icon: '👥' },
  '副组级': { label: '卫生监督长', icon: '🔍' },
  '普通成员': { label: '普通同学', icon: '🌱' }
};

export const PROMOTION_REQUIREMENTS: PromotionRequirement[] = [
  {
    position: '副组级',
    support: 35,
    trust: 45,
    other: '组织能力≥40 或 沟通能力≥40'
  },
  {
    position: '正组级',
    support: 55,
    trust: 55,
    other: '组织能力≥65，担任副组级满2个月'
  },
  {
    position: '副科级',
    organize_ability: 75,
    support: 45,
    trust: 65,
    score: 80,
    other: '学业成绩大于等于80'
  },
  {
    position: '正科级',
    communicate_ability: 75,
    support: 55,
    trust: 75,
    other: '副科级满1学期，无教学事故'
  },
  {
    position: '副委级',
    responsibility: 75,
    support: 65,
    trust: 75,
    other: '成功组织过至少1次班级大型活动'
  },
  {
    position: '正委级',
    organize_ability: 85,
    support: 75,
    trust: 85,
    other: '副委级满1学期，获得“优秀班干部”称号'
  },
  {
    position: '副班级',
    organize_ability: 85,
    communicate_ability: 85,
    responsibility: 85,
    support: 85,
    trust: 92,
    other: '曾任正委级，获得校级表彰，无违纪记录'
  },
  {
    position: '正班级',
    organize_ability: 95,
    communicate_ability: 95,
    responsibility: 95,
    support: 95,
    trust: 98,
    other: '副班级满1学期，全班同学投票通过率≥80%'
  }
];

export const COMMON_TASKS: Task[] = [
  {
    id: 'clean_duty',
    type: 'common',
    name: '认真完成值日',
    description: '打扫教室卫生，保持环境整洁。',
    energy_cost: 10,
    rewards: {
      responsibility: 5,
      organize_ability: 2,
      support: 2 
    },
    execution_stage: 'Daily'
  },
  {
    id: 'clean_blackboard',
    type: 'common',
    name: '主动擦黑板',
    description: '课间主动擦黑板，方便老师上课。',
    energy_cost: 5,
    rewards: {
      support: 5,
      responsibility: 2,
      trust: 2
    },
    execution_stage: 'Daily'
  },
  {
    id: 'help_study',
    type: 'common',
    name: '帮助同学解题',
    description: '利用午休时间帮助同学解答难题。',
    energy_cost: 15,
    requirements: {
      score: 65 // Lowered requirement
    },
    rewards: {
      communicate_ability: 5,
      support: 8,
      score: 5 // Increased score reward
    },
    execution_stage: 'Daily'
  },
  {
    id: 'donate_book',
    type: 'common',
    name: '为班级捐书',
    description: '捐赠一本课外书给班级图书角。',
    energy_cost: 5,
    rewards: {
      support: 10,
      trust: 5,
      responsibility: 3
    },
    execution_stage: 'Q1' // Also Q3
  },
  {
    id: 'organize_files',
    type: 'common',
    name: '整理班级图书角',
    description: '整理图书角书籍，分类摆放整齐。',
    energy_cost: 10,
    rewards: {
      organize_ability: 8,
      trust: 2,
      responsibility: 2
    },
    execution_stage: 'Daily'
  },
  {
    id: 'active_speech',
    type: 'common',
    name: '课堂积极发言',
    description: '在课堂上积极回答老师问题。',
    energy_cost: 5,
    rewards: {
      communicate_ability: 5,
      score: 5, // Increased score reward
      trust: 2
    },
    execution_stage: 'Daily'
  },
  {
    id: 'self_study',
    type: 'common',
    name: '认真自习',
    description: '利用课余时间复习功课，提升成绩。',
    energy_cost: 15,
    rewards: {
      score: 10,
      responsibility: 2
    },
    execution_stage: 'Daily'
  },
  {
    id: 'report_violation',
    type: 'common',
    name: '举报违纪行为',
    description: '向老师报告班级违纪情况。',
    energy_cost: 0,
    rewards: {
      trust: 10,
      responsibility: 5,
      support: -25 // Risk
    },
    execution_stage: 'Any'
  },
  {
    id: 'rest_break',
    type: 'common',
    name: '课间小憩',
    description: '短暂休息，恢复少量精力。',
    energy_cost: 0,
    rewards: {
      energy: 15
    },
    execution_stage: 'Daily'
  },
  {
    id: 'eat_snacks',
    type: 'common',
    name: '分享零食',
    description: '和同学分享零食，恢复精力并增加支持。',
    energy_cost: 0,
    rewards: {
      energy: 8,
      support: 5
    },
    execution_stage: 'Daily'
  },
  {
    id: 'play_games',
    type: 'common',
    name: '周末游戏',
    description: '尽情放松，大幅恢复精力，但会影响学习。',
    energy_cost: 0,
    rewards: {
      energy: 25,
      score: -5
    },
    execution_stage: 'Daily'
  }
];
