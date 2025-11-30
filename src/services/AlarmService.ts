import { Alarm } from '../types';

const STORAGE_KEY = 'digital_clock_alarms';

export class AlarmService {
  private static instance: AlarmService;
  private alarms: Alarm[] = [];
  private listeners: Set<() => void> = new Set();

  private constructor() {
    this.loadAlarms();
  }

  static getInstance(): AlarmService {
    if (!AlarmService.instance) {
      AlarmService.instance = new AlarmService();
    }
    return AlarmService.instance;
  }

  private loadAlarms(): void {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        this.alarms = JSON.parse(stored);
      }
    } catch (error) {
      console.error('Failed to load alarms:', error);
      this.alarms = [];
    }
  }

  private saveAlarms(): void {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.alarms));
      this.notifyListeners();
    } catch (error) {
      console.error('Failed to save alarms:', error);
    }
  }

  private notifyListeners(): void {
    this.listeners.forEach(listener => listener());
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  getAlarms(): Alarm[] {
    return [...this.alarms];
  }

  addAlarm(alarm: Omit<Alarm, 'id'>): Alarm {
    const newAlarm: Alarm = {
      ...alarm,
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
    };
    this.alarms.push(newAlarm);
    this.saveAlarms();
    return newAlarm;
  }

  updateAlarm(id: string, updates: Partial<Alarm>): void {
    const index = this.alarms.findIndex(a => a.id === id);
    if (index !== -1) {
      this.alarms[index] = { ...this.alarms[index], ...updates };
      this.saveAlarms();
    }
  }

  deleteAlarm(id: string): void {
    this.alarms = this.alarms.filter(a => a.id !== id);
    this.saveAlarms();
  }

  toggleAlarm(id: string): void {
    const alarm = this.alarms.find(a => a.id === id);
    if (alarm) {
      alarm.enabled = !alarm.enabled;
      this.saveAlarms();
    }
  }

  shouldAlarmRing(alarm: Alarm, currentTime: Date): boolean {
    if (!alarm.enabled) return false;

    const [hours, minutes] = alarm.time.split(':').map(Number);
    const now = currentTime;
    
    if (now.getHours() !== hours || now.getMinutes() !== minutes || now.getSeconds() !== 0) {
      return false;
    }

    const dayOfWeek = now.getDay();

    switch (alarm.repeat) {
      case 'once':
        // For once, we should disable it after it rings
        return true;
      case 'daily':
        return true;
      case 'weekdays':
        return dayOfWeek >= 1 && dayOfWeek <= 5;
      case 'weekends':
        return dayOfWeek === 0 || dayOfWeek === 6;
      case 'custom':
        return alarm.days ? alarm.days.includes(dayOfWeek) : false;
      default:
        return false;
    }
  }

  checkAlarms(currentTime: Date): Alarm[] {
    const ringingAlarms = this.alarms.filter(alarm => 
      this.shouldAlarmRing(alarm, currentTime)
    );

    // Disable 'once' alarms after they ring
    ringingAlarms.forEach(alarm => {
      if (alarm.repeat === 'once') {
        this.updateAlarm(alarm.id, { enabled: false });
      }
    });

    return ringingAlarms;
  }
}
