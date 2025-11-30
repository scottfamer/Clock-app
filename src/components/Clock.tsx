import React, { useState, useEffect } from 'react';
import { WorldTimeService } from '../services/WorldTimeService';
import { TimeFormat } from '../types';

interface ClockProps {
  timezone: string;
  timeFormat: TimeFormat;
}

export const Clock: React.FC<ClockProps> = ({ timezone, timeFormat }) => {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    // Use requestAnimationFrame for smoother updates
    let animationFrameId: number;
    let lastSecond = -1;

    const updateTime = () => {
      const now = new Date(new Date().toLocaleString('en-US', { timeZone: timezone }));
      const currentSecond = now.getSeconds();

      if (currentSecond !== lastSecond) {
        setTime(now);
        lastSecond = currentSecond;
      }

      animationFrameId = requestAnimationFrame(updateTime);
    };

    updateTime();

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [timezone]);

  const formatTimeDisplay = (): string => {
    if (timeFormat === '24h') {
      return time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } else {
      const timeStr = time.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
      return timeStr;
    }
  };

  const formatDateDisplay = (): string => {
    return time.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const timeDisplay = formatTimeDisplay();
  const isPM = time.getHours() >= 12;
  const period = timeFormat === '12h' ? (isPM ? 'PM' : 'AM') : '';

  return (
    <div className="text-center animate-fade-in">
      <div className="inline-flex items-baseline justify-center gap-3 mb-4">
        <div className="font-mono text-7xl md:text-9xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-primary-700 dark:from-primary-400 dark:to-primary-600 transition-all duration-300">
          {timeDisplay.split(' ')[0]}
        </div>
        {period && (
          <div className="text-2xl md:text-4xl font-semibold text-gray-600 dark:text-gray-400 mb-4">
            {period}
          </div>
        )}
      </div>
      <div className="text-lg md:text-xl text-gray-600 dark:text-gray-400 font-medium">
        {formatDateDisplay()}
      </div>
      <div className="text-sm md:text-base text-gray-500 dark:text-gray-500 mt-2">
        {WorldTimeService.getCurrentOffset(timezone)}
      </div>
    </div>
  );
};
