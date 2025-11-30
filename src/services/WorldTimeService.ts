import { TimeZoneOption } from '../types';

export class WorldTimeService {
  private static timezones: TimeZoneOption[] = [
    // Major cities and regions
    { value: 'America/New_York', label: 'New York (EST)', offset: 'UTC-5' },
    { value: 'America/Chicago', label: 'Chicago (CST)', offset: 'UTC-6' },
    { value: 'America/Denver', label: 'Denver (MST)', offset: 'UTC-7' },
    { value: 'America/Los_Angeles', label: 'Los Angeles (PST)', offset: 'UTC-8' },
    { value: 'America/Anchorage', label: 'Anchorage (AKST)', offset: 'UTC-9' },
    { value: 'Pacific/Honolulu', label: 'Honolulu (HST)', offset: 'UTC-10' },
    
    // Europe
    { value: 'Europe/London', label: 'London (GMT)', offset: 'UTC+0' },
    { value: 'Europe/Paris', label: 'Paris (CET)', offset: 'UTC+1' },
    { value: 'Europe/Berlin', label: 'Berlin (CET)', offset: 'UTC+1' },
    { value: 'Europe/Stockholm', label: 'Stockholm (CET)', offset: 'UTC+1' },
    { value: 'Europe/Rome', label: 'Rome (CET)', offset: 'UTC+1' },
    { value: 'Europe/Madrid', label: 'Madrid (CET)', offset: 'UTC+1' },
    { value: 'Europe/Athens', label: 'Athens (EET)', offset: 'UTC+2' },
    { value: 'Europe/Moscow', label: 'Moscow (MSK)', offset: 'UTC+3' },
    { value: 'Europe/Istanbul', label: 'Istanbul (TRT)', offset: 'UTC+3' },
    
    // Asia
    { value: 'Asia/Dubai', label: 'Dubai (GST)', offset: 'UTC+4' },
    { value: 'Asia/Karachi', label: 'Karachi (PKT)', offset: 'UTC+5' },
    { value: 'Asia/Kolkata', label: 'Mumbai (IST)', offset: 'UTC+5:30' },
    { value: 'Asia/Dhaka', label: 'Dhaka (BST)', offset: 'UTC+6' },
    { value: 'Asia/Bangkok', label: 'Bangkok (ICT)', offset: 'UTC+7' },
    { value: 'Asia/Singapore', label: 'Singapore (SGT)', offset: 'UTC+8' },
    { value: 'Asia/Hong_Kong', label: 'Hong Kong (HKT)', offset: 'UTC+8' },
    { value: 'Asia/Shanghai', label: 'Shanghai (CST)', offset: 'UTC+8' },
    { value: 'Asia/Tokyo', label: 'Tokyo (JST)', offset: 'UTC+9' },
    { value: 'Asia/Seoul', label: 'Seoul (KST)', offset: 'UTC+9' },
    
    // Australia & Pacific
    { value: 'Australia/Sydney', label: 'Sydney (AEDT)', offset: 'UTC+11' },
    { value: 'Australia/Melbourne', label: 'Melbourne (AEDT)', offset: 'UTC+11' },
    { value: 'Australia/Brisbane', label: 'Brisbane (AEST)', offset: 'UTC+10' },
    { value: 'Australia/Perth', label: 'Perth (AWST)', offset: 'UTC+8' },
    { value: 'Pacific/Auckland', label: 'Auckland (NZDT)', offset: 'UTC+13' },
    { value: 'Pacific/Fiji', label: 'Fiji (FJT)', offset: 'UTC+12' },
    
    // Middle East & Africa
    { value: 'Africa/Cairo', label: 'Cairo (EET)', offset: 'UTC+2' },
    { value: 'Africa/Johannesburg', label: 'Johannesburg (SAST)', offset: 'UTC+2' },
    { value: 'Africa/Lagos', label: 'Lagos (WAT)', offset: 'UTC+1' },
    { value: 'Africa/Nairobi', label: 'Nairobi (EAT)', offset: 'UTC+3' },
    
    // Americas
    { value: 'America/Toronto', label: 'Toronto (EST)', offset: 'UTC-5' },
    { value: 'America/Mexico_City', label: 'Mexico City (CST)', offset: 'UTC-6' },
    { value: 'America/Sao_Paulo', label: 'São Paulo (BRT)', offset: 'UTC-3' },
    { value: 'America/Buenos_Aires', label: 'Buenos Aires (ART)', offset: 'UTC-3' },
    { value: 'America/Lima', label: 'Lima (PET)', offset: 'UTC-5' },
    { value: 'America/Bogota', label: 'Bogotá (COT)', offset: 'UTC-5' },
    
    // UTC
    { value: 'UTC', label: 'UTC (Coordinated Universal Time)', offset: 'UTC+0' },
  ];

  static getTimeZones(): TimeZoneOption[] {
    return this.timezones;
  }

  static getTimeInZone(timezone: string): Date {
    return new Date(new Date().toLocaleString('en-US', { timeZone: timezone }));
  }

  static formatTime(date: Date, format: '12h' | '24h'): string {
    if (format === '24h') {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
    } else {
      return date.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });
    }
  }

  static formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    });
  }

  static getCurrentOffset(timezone: string): string {
    const date = new Date();
    const utcDate = new Date(date.toLocaleString('en-US', { timeZone: 'UTC' }));
    const tzDate = new Date(date.toLocaleString('en-US', { timeZone: timezone }));
    
    const offsetMinutes = (tzDate.getTime() - utcDate.getTime()) / (1000 * 60);
    const offsetHours = Math.floor(Math.abs(offsetMinutes) / 60);
    const offsetMins = Math.abs(offsetMinutes) % 60;
    
    const sign = offsetMinutes >= 0 ? '+' : '-';
    return `UTC${sign}${offsetHours}${offsetMins > 0 ? `:${offsetMins}` : ''}`;
  }
}
