## 1. 架构设计

```mermaid
graph TD
  A[用户浏览器] --> B[React前端应用]
  B --> C[Supabase客户端]
  C --> D[Supabase服务]
  
  subgraph "前端层"
    B
  end
  
  subgraph "服务层（Supabase提供）"
    D
  end
  
  D --> E[(PostgreSQL数据库)]
  D --> F[身份验证服务]
  D --> G[实时订阅服务]
```

## 2. 技术栈描述

* **前端**: React\@18 + TypeScript\@5 + Vite\@5

* **样式**: TailwindCSS\@3 + Framer Motion\@11 (动画)

* **状态管理**: Zustand\@4 (轻量级状态管理)

* **图表库**: Recharts\@2 (数据可视化)

* **UI组件**: HeadlessUI\@1 + RadixUI\@1

* **初始化工具**: vite-init

* **后端**: Supabase (BaaS平台)

* **数据库**: PostgreSQL (由Supabase提供)

* **部署**: Vercel (前端) + Supabase (后端)

## 3. 路由定义

| 路由路径      | 页面用途         |
| --------- | ------------ |
| /         | 首页，角色创建和存档选择 |
| /game     | 主游戏界面，核心游戏逻辑 |
| /profile  | 角色档案，属性详情展示  |
| /event    | 事件处理页面       |
| /ranking  | 排行榜页面        |
| /settings | 游戏设置页面       |

## 4. 数据模型定义

### 4.1 核心数据表结构

```mermaid
erDiagram
  PLAYER ||--o{ GAME_SAVE : creates
  GAME_SAVE ||--o{ GAME_EVENT : triggers
  GAME_SAVE ||--o{ TASK_RECORD : completes
  
  PLAYER {
    uuid id PK
    string email
    string nickname
    timestamp created_at
    timestamp last_login
  }
  
  GAME_SAVE {
    uuid id PK
    uuid player_id FK
    string character_name
    integer score
    integer energy
    integer support
    integer trust
    integer organize_ability
    integer communicate_ability
    integer responsibility
    integer points
    integer mistakes
    string current_position
    integer game_quarter
    boolean is_active
    json game_state
    timestamp created_at
    timestamp updated_at
  }
  
  GAME_EVENT {
    uuid id PK
    uuid save_id FK
    string event_type
    string event_id
    json event_data
    string choice_made
    json outcome
    timestamp occurred_at
  }
  
  TASK_RECORD {
    uuid id PK
    uuid save_id FK
    string task_id
    string task_type
    boolean completed
    integer energy_cost
    json rewards
    timestamp completed_at
  }
```

### 4.2 数据库表定义

**玩家表 (players)**

```sql
CREATE TABLE players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  nickname VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_players_email ON players(email);
CREATE INDEX idx_players_last_login ON players(last_login DESC);
```

**游戏存档表 (game\_saves)**

```sql
CREATE TABLE game_saves (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  player_id UUID REFERENCES players(id) ON DELETE CASCADE,
  character_name VARCHAR(100) NOT NULL,
  score INTEGER DEFAULT 75,
  energy INTEGER DEFAULT 80,
  support INTEGER DEFAULT 50,
  trust INTEGER DEFAULT 60,
  organize_ability INTEGER DEFAULT 40,
  communicate_ability INTEGER DEFAULT 50,
  responsibility INTEGER DEFAULT 45,
  points INTEGER DEFAULT 0,
  mistakes INTEGER DEFAULT 0,
  current_position VARCHAR(50) DEFAULT '普通成员',
  game_quarter INTEGER DEFAULT 1,
  is_active BOOLEAN DEFAULT true,
  game_state JSONB DEFAULT '{}',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_game_saves_player_id ON game_saves(player_id);
CREATE INDEX idx_game_saves_is_active ON game_saves(is_active);
CREATE INDEX idx_game_saves_updated_at ON game_saves(updated_at DESC);
```

**游戏事件记录表 (game\_events)**

```sql
CREATE TABLE game_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID REFERENCES game_saves(id) ON DELETE CASCADE,
  event_type VARCHAR(50) NOT NULL,
  event_id VARCHAR(100) NOT NULL,
  event_data JSONB NOT NULL,
  choice_made VARCHAR(10),
  outcome JSONB,
  occurred_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_game_events_save_id ON game_events(save_id);
CREATE INDEX idx_game_events_event_type ON game_events(event_type);
CREATE INDEX idx_game_events_occurred_at ON game_events(occurred_at DESC);
```

**任务记录表 (task\_records)**

```sql
CREATE TABLE task_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID REFERENCES game_saves(id) ON DELETE CASCADE,
  task_id VARCHAR(100) NOT NULL,
  task_type VARCHAR(50) NOT NULL,
  completed BOOLEAN DEFAULT true,
  energy_cost INTEGER NOT NULL,
  rewards JSONB NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 索引
CREATE INDEX idx_task_records_save_id ON task_records(save_id);
CREATE INDEX idx_task_records_task_type ON task_records(task_type);
CREATE INDEX idx_task_records_completed_at ON task_records(completed_at DESC);
```

## 5. Supabase权限配置

```sql
-- 基本权限设置
GRANT SELECT ON players TO anon;
GRANT ALL PRIVILEGES ON players TO authenticated;

GRANT SELECT ON game_saves TO anon;
GRANT ALL PRIVILEGES ON game_saves TO authenticated;

GRANT SELECT ON game_events TO anon;
GRANT ALL PRIVILEGES ON game_events TO authenticated;

GRANT SELECT ON task_records TO anon;
GRANT ALL PRIVILEGES ON task_records TO authenticated;

-- RLS (Row Level Security) 策略
ALTER TABLE game_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_records ENABLE ROW LEVEL SECURITY;

-- 游戏存档访问策略
CREATE POLICY "用户只能访问自己的存档" ON game_saves
  FOR ALL USING (auth.uid() = player_id);

-- 事件记录访问策略
CREATE POLICY "用户只能访问自己存档的事件" ON game_events
  FOR ALL USING (save_id IN (
    SELECT id FROM game_saves WHERE player_id = auth.uid()
  ));

-- 任务记录访问策略
CREATE POLICY "用户只能访问自己存档的任务记录" ON task_records
  FOR ALL USING (save_id IN (
    SELECT id FROM game_saves WHERE player_id = auth.uid()
  ));
```

## 6. 前端架构设计

### 6.1 组件结构

```
src/
├── components/          # 通用组件
│   ├── ui/             # 基础UI组件
│   ├── game/           # 游戏专用组件
│   └── charts/         # 图表组件
├── pages/              # 页面组件
│   ├── Home.tsx
│   ├── Game.tsx
│   ├── Profile.tsx
│   └── Ranking.tsx
├── hooks/              # 自定义Hooks
│   ├── useGameState.ts
│   ├── useEvents.ts
│   └── useTasks.ts
├── stores/             # 状态管理
│   ├── gameStore.ts
│   └── userStore.ts
├── utils/              # 工具函数
│   ├── gameLogic.ts
│   ├── eventSystem.ts
│   └── constants.ts
├── types/              # TypeScript类型定义
└── lib/                # 第三方库配置
    └── supabase.ts
```

### 6.2 核心游戏逻辑

* **状态管理**: 使用Zustand管理游戏状态，包括玩家属性、当前职务、游戏进度等

* **事件系统**: 基于条件和概率的事件触发机制，68个事件的权重计算

* **任务系统**: 职务相关的任务执行逻辑，包含前置条件检查和资源消耗计算

* **晋升系统**: 基于积分、能力值、支持度、信任度的综合评估算法

* **存档系统**: 自动保存机制，支持多存档管理

### 6.3 性能优化

* **组件懒加载**: 路由级别的代码分割

* **虚拟滚动**: 大量事件记录的性能优化

* **缓存策略**: 游戏配置的本地缓存

* **图片优化**: WebP格式和懒加载

