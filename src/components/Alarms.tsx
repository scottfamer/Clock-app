import React, { useState, useEffect } from 'react';
import { Bell, Plus, X, Clock, Trash2, Edit2 } from 'lucide-react';
import { Alarm, RepeatOption } from '../types';
import { AlarmService } from '../services/AlarmService';
import { playAlarmSound, playClickSound } from '../utils/soundUtils';

const DAYS_OF_WEEK = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const Alarms: React.FC = () => {
  const [alarms, setAlarms] = useState<Alarm[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingAlarm, setEditingAlarm] = useState<Alarm | null>(null);
  const [ringingAlarm, setRingingAlarm] = useState<Alarm | null>(null);

  const alarmService = AlarmService.getInstance();

  useEffect(() => {
    setAlarms(alarmService.getAlarms());
    
    const unsubscribe = alarmService.subscribe(() => {
      setAlarms(alarmService.getAlarms());
    });

    // Check alarms every second
    const interval = setInterval(() => {
      const now = new Date();
      const ringing = alarmService.checkAlarms(now);
      
      if (ringing.length > 0 && !ringingAlarm) {
        setRingingAlarm(ringing[0]);
        playAlarmSound(3000);
      }
    }, 1000);

    return () => {
      unsubscribe();
      clearInterval(interval);
    };
  }, [alarmService, ringingAlarm]);

  const handleCreateAlarm = () => {
    setEditingAlarm(null);
    setShowModal(true);
    playClickSound();
  };

  const handleEditAlarm = (alarm: Alarm) => {
    setEditingAlarm(alarm);
    setShowModal(true);
    playClickSound();
  };

  const handleDeleteAlarm = (id: string) => {
    alarmService.deleteAlarm(id);
    playClickSound();
  };

  const handleToggleAlarm = (id: string) => {
    alarmService.toggleAlarm(id);
    playClickSound();
  };

  const handleDismissRinging = () => {
    setRingingAlarm(null);
  };

  const handleSnooze = () => {
    // Snooze for 5 minutes
    if (ringingAlarm) {
      const now = new Date();
      now.setMinutes(now.getMinutes() + 5);
      const snoozeTime = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      alarmService.addAlarm({
        time: snoozeTime,
        label: `${ringingAlarm.label} (Snoozed)`,
        enabled: true,
        repeat: 'once',
        sound: true,
      });
    }
    setRingingAlarm(null);
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Bell className="w-6 h-6 text-primary-500" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Alarms</h2>
        </div>
        <button
          onClick={handleCreateAlarm}
          className="flex items-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
        >
          <Plus className="w-5 h-5" />
          Add Alarm
        </button>
      </div>

      <div className="space-y-3">
        {alarms.length === 0 ? (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <Clock className="w-16 h-16 mx-auto mb-4 opacity-50" />
            <p className="text-lg">No alarms set</p>
            <p className="text-sm mt-2">Click "Add Alarm" to create your first alarm</p>
          </div>
        ) : (
          alarms.map((alarm) => (
            <div
              key={alarm.id}
              className={`p-4 rounded-lg border-2 transition-all ${
                alarm.enabled
                  ? 'border-primary-300 dark:border-primary-700 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3">
                    <span className={`text-3xl font-mono font-bold ${
                      alarm.enabled
                        ? 'text-primary-700 dark:text-primary-400'
                        : 'text-gray-400 dark:text-gray-600'
                    }`}>
                      {alarm.time}
                    </span>
                    <span className={`text-sm px-2 py-1 rounded ${
                      alarm.enabled
                        ? 'bg-primary-200 dark:bg-primary-800 text-primary-800 dark:text-primary-200'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
                    }`}>
                      {alarm.repeat === 'once' ? 'Once' : 
                       alarm.repeat === 'daily' ? 'Daily' :
                       alarm.repeat === 'weekdays' ? 'Weekdays' :
                       alarm.repeat === 'weekends' ? 'Weekends' : 'Custom'}
                    </span>
                  </div>
                  <p className={`text-sm mt-1 ${
                    alarm.enabled
                      ? 'text-gray-700 dark:text-gray-300'
                      : 'text-gray-500 dark:text-gray-500'
                  }`}>
                    {alarm.label || 'Alarm'}
                  </p>
                  {alarm.repeat === 'custom' && alarm.days && (
                    <div className="flex gap-1 mt-2">
                      {DAYS_OF_WEEK.map((day, index) => (
                        <span
                          key={day}
                          className={`text-xs px-2 py-1 rounded ${
                            alarm.days!.includes(index)
                              ? 'bg-primary-200 dark:bg-primary-800 text-primary-800 dark:text-primary-200'
                              : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-500'
                          }`}
                        >
                          {day}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleEditAlarm(alarm)}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-primary-500 dark:hover:text-primary-400 transition-colors"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteAlarm(alarm.id)}
                    className="p-2 text-gray-600 dark:text-gray-400 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={alarm.enabled}
                      onChange={() => handleToggleAlarm(alarm.id)}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-300 dark:bg-gray-600 rounded-full peer peer-checked:bg-primary-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all"></div>
                  </label>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showModal && (
        <AlarmModal
          alarm={editingAlarm}
          onClose={() => setShowModal(false)}
          onSave={(alarmData) => {
            if (editingAlarm) {
              alarmService.updateAlarm(editingAlarm.id, alarmData);
            } else {
              alarmService.addAlarm(alarmData);
            }
            setShowModal(false);
            playClickSound();
          }}
        />
      )}

      {ringingAlarm && (
        <AlarmRingingModal
          alarm={ringingAlarm}
          onDismiss={handleDismissRinging}
          onSnooze={handleSnooze}
        />
      )}
    </div>
  );
};

interface AlarmModalProps {
  alarm: Alarm | null;
  onClose: () => void;
  onSave: (alarm: Omit<Alarm, 'id'>) => void;
}

const AlarmModal: React.FC<AlarmModalProps> = ({ alarm, onClose, onSave }) => {
  const [time, setTime] = useState(alarm?.time || '07:00');
  const [label, setLabel] = useState(alarm?.label || '');
  const [repeat, setRepeat] = useState<RepeatOption>(alarm?.repeat || 'once');
  const [selectedDays, setSelectedDays] = useState<number[]>(alarm?.days || []);

  const handleSave = () => {
    onSave({
      time,
      label,
      enabled: alarm?.enabled ?? true,
      repeat,
      days: repeat === 'custom' ? selectedDays : undefined,
      sound: true,
    });
  };

  const toggleDay = (day: number) => {
    setSelectedDays(prev =>
      prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day].sort()
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 w-full max-w-md shadow-2xl animate-slide-up">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
            {alarm ? 'Edit Alarm' : 'New Alarm'}
          </h3>
          <button
            onClick={onClose}
            className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3 text-2xl font-mono font-bold bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Label
            </label>
            <input
              type="text"
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              placeholder="Wake up, Meeting, etc."
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Repeat
            </label>
            <select
              value={repeat}
              onChange={(e) => setRepeat(e.target.value as RepeatOption)}
              className="w-full px-4 py-2 bg-gray-50 dark:bg-gray-700 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 text-gray-900 dark:text-white"
            >
              <option value="once">Once</option>
              <option value="daily">Daily</option>
              <option value="weekdays">Weekdays</option>
              <option value="weekends">Weekends</option>
              <option value="custom">Custom</option>
            </select>
          </div>

          {repeat === 'custom' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Days
              </label>
              <div className="flex gap-2">
                {DAYS_OF_WEEK.map((day, index) => (
                  <button
                    key={day}
                    onClick={() => toggleDay(index)}
                    className={`flex-1 py-2 rounded-lg font-medium transition-colors ${
                      selectedDays.includes(index)
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 px-6 py-3 bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 font-semibold rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="flex-1 px-6 py-3 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

interface AlarmRingingModalProps {
  alarm: Alarm;
  onDismiss: () => void;
  onSnooze: () => void;
}

const AlarmRingingModal: React.FC<AlarmRingingModalProps> = ({ alarm, onDismiss, onSnooze }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 w-full max-w-md shadow-2xl animate-slide-up text-center">
        <Bell className="w-20 h-20 mx-auto mb-4 text-primary-500 animate-pulse-slow" />
        <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          {alarm.time}
        </h3>
        <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
          {alarm.label || 'Alarm'}
        </p>
        <div className="flex gap-3">
          <button
            onClick={onSnooze}
            className="flex-1 px-6 py-4 bg-gray-500 hover:bg-gray-600 text-white font-semibold rounded-lg transition-colors text-lg"
          >
            Snooze (5 min)
          </button>
          <button
            onClick={onDismiss}
            className="flex-1 px-6 py-4 bg-primary-500 hover:bg-primary-600 text-white font-semibold rounded-lg transition-colors text-lg shadow-lg"
          >
            Dismiss
          </button>
        </div>
      </div>
    </div>
  );
};
