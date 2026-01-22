import { GameSave } from "./index";

export interface QuarterEventOption {
    text: string;
    tag: string;
    tagColor: 'blue' | 'red' | 'orange';
    effects: Partial<GameSave>;
    reply?: string;
}

export interface QuarterEvent {
    id: string;
    sender: string;
    role: string;
    avatar: string;
    message: string;
    options: QuarterEventOption[];
}
