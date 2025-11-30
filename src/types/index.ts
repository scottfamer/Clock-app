export interface Alarm {
  id: string;
  time: string; // HH:MM format
  label: string;
  enabled: boolean;
  repeat: RepeatOption;
  days?: number[]; // 0-6, Sunday-Saturday
  sound: boolean;
}

export type RepeatOption = 'once' | 'daily' | 'weekdays' | 'weekends' | 'custom';

export interface TimerState {
  hours: number;
  minutes: number;
  seconds: number;
  isRunning: boolean;
  isPaused: boolean;
  totalSeconds: number;
  remainingSeconds: number;
}

export interface TimeZoneOption {
  value: string;
  label: string;
  offset: string;
}

export type Theme = 'light' | 'dark';

export type TimeFormat = '12h' | '24h';

export interface AppSettings {
  theme: Theme;
  timeFormat: TimeFormat;
  selectedTimeZone: string;
  soundEnabled: boolean;
}
