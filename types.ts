export interface ScriptOptions {
  genre: string;
  tone: string;
  setting: string;
  customPrompt: string;
  duration: string;
}

export interface GeneratedScript {
  title: string;
  content: string;
  characters: string[];
}

export enum GenerationStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
