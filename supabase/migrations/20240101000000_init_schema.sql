-- Create tables
CREATE TABLE IF NOT EXISTS players (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email VARCHAR(255) UNIQUE,
  nickname VARCHAR(100) NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  last_login TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS game_saves (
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

CREATE TABLE IF NOT EXISTS game_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID REFERENCES game_saves(id) ON DELETE CASCADE,
  event_type VARCHAR(50) NOT NULL,
  event_id VARCHAR(100) NOT NULL,
  event_data JSONB NOT NULL,
  choice_made VARCHAR(10),
  outcome JSONB,
  occurred_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS task_records (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  save_id UUID REFERENCES game_saves(id) ON DELETE CASCADE,
  task_id VARCHAR(100) NOT NULL,
  task_type VARCHAR(50) NOT NULL,
  completed BOOLEAN DEFAULT true,
  energy_cost INTEGER NOT NULL,
  rewards JSONB NOT NULL,
  completed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_players_email ON players(email);
CREATE INDEX IF NOT EXISTS idx_players_last_login ON players(last_login DESC);
CREATE INDEX IF NOT EXISTS idx_game_saves_player_id ON game_saves(player_id);
CREATE INDEX IF NOT EXISTS idx_game_saves_is_active ON game_saves(is_active);
CREATE INDEX IF NOT EXISTS idx_game_saves_updated_at ON game_saves(updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_game_events_save_id ON game_events(save_id);
CREATE INDEX IF NOT EXISTS idx_game_events_event_type ON game_events(event_type);
CREATE INDEX IF NOT EXISTS idx_game_events_occurred_at ON game_events(occurred_at DESC);
CREATE INDEX IF NOT EXISTS idx_task_records_save_id ON task_records(save_id);
CREATE INDEX IF NOT EXISTS idx_task_records_task_type ON task_records(task_type);
CREATE INDEX IF NOT EXISTS idx_task_records_completed_at ON task_records(completed_at DESC);

-- Permissions
GRANT SELECT ON players TO anon;
GRANT ALL PRIVILEGES ON players TO authenticated;

GRANT SELECT ON game_saves TO anon;
GRANT ALL PRIVILEGES ON game_saves TO authenticated;

GRANT SELECT ON game_events TO anon;
GRANT ALL PRIVILEGES ON game_events TO authenticated;

GRANT SELECT ON task_records TO anon;
GRANT ALL PRIVILEGES ON task_records TO authenticated;

-- RLS
ALTER TABLE game_saves ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_events ENABLE ROW LEVEL SECURITY;
ALTER TABLE task_records ENABLE ROW LEVEL SECURITY;

-- Policies
CREATE POLICY "用户只能访问自己的存档" ON game_saves
  FOR ALL USING (auth.uid() = player_id);

CREATE POLICY "用户只能访问自己存档的事件" ON game_events
  FOR ALL USING (save_id IN (
    SELECT id FROM game_saves WHERE player_id = auth.uid()
  ));

CREATE POLICY "用户只能访问自己存档的任务记录" ON task_records
  FOR ALL USING (save_id IN (
    SELECT id FROM game_saves WHERE player_id = auth.uid()
  ));
