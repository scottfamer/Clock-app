import { useState, useEffect } from 'react';
import { Sun, Moon, Settings } from 'lucide-react';
import { Clock } from './components/Clock';
import { Alarms } from './components/Alarms';
import { Timer } from './components/Timer';
import { WorldTime } from './components/WorldTime';
import { Theme, TimeFormat } from './types';

const SETTINGS_KEY = 'digital_clock_settings';

function App() {
  const [theme, setTheme] = useState<Theme>('light');
  const [timeFormat, setTimeFormat] = useState<TimeFormat>('12h');
  const [selectedTimeZone, setSelectedTimeZone] = useState('Europe/Stockholm');
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState<'alarms' | 'timer'>('alarms');

  // Load settings from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(SETTINGS_KEY);
      if (stored) {
        const settings = JSON.parse(stored);
        setTheme(settings.theme || 'light');
        setTimeFormat(settings.timeFormat || '12h');
        setSelectedTimeZone(settings.selectedTimeZone || 'Europe/Stockholm');
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
    }
  }, []);

  // Save settings to localStorage and update DOM
  useEffect(() => {
    localStorage.setItem(
      SETTINGS_KEY,
      JSON.stringify({ theme, timeFormat, selectedTimeZone })
    );
    
    // Update document class for theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme, timeFormat, selectedTimeZone]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <header className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white">
            Digital Clock
          </h1>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
              aria-label="Toggle theme"
            >
              {theme === 'light' ? (
                <Moon className="w-5 h-5 text-gray-700 dark:text-gray-300" />
              ) : (
                <Sun className="w-5 h-5 text-yellow-500" />
              )}
            </button>
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
              aria-label="Toggle settings"
            >
              <Settings className={`w-5 h-5 text-gray-700 dark:text-gray-300 transition-transform ${
                showSettings ? 'rotate-90' : ''
              }`} />
            </button>
          </div>
        </header>

        {/* Settings Panel */}
        {showSettings && (
          <div className="mb-6 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 animate-slide-up">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">Settings</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Time Format
                </label>
                <div className="flex gap-3">
                  <button
                    onClick={() => setTimeFormat('12h')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      timeFormat === '12h'
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    12 Hour
                  </button>
                  <button
                    onClick={() => setTimeFormat('24h')}
                    className={`flex-1 px-4 py-2 rounded-lg font-medium transition-colors ${
                      timeFormat === '24h'
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600'
                    }`}
                  >
                    24 Hour
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Clock Display */}
        <div className="mb-8 bg-white dark:bg-gray-800 rounded-2xl p-8 md:p-12 shadow-xl border border-gray-200 dark:border-gray-700">
          <Clock timezone={selectedTimeZone} timeFormat={timeFormat} />
          <div className="mt-6">
            <WorldTime
              selectedTimezone={selectedTimeZone}
              onTimezoneChange={setSelectedTimeZone}
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="flex gap-2 bg-white dark:bg-gray-800 rounded-lg p-2 shadow-md border border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setActiveTab('alarms')}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'alarms'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Alarms
            </button>
            <button
              onClick={() => setActiveTab('timer')}
              className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${
                activeTab === 'timer'
                  ? 'bg-primary-500 text-white shadow-md'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              Timer
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="animate-fade-in">
          {activeTab === 'alarms' ? <Alarms /> : <Timer />}
        </div>
      </div>
    </div>
  );
}

export default App;
