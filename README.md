# Digital Clock Application

A modern, feature-rich digital clock application built with React, TypeScript, and Tailwind CSS.

## Features

- **Real-time Digital Clock**: Live updating display with smooth transitions
- **Multiple Alarms**: Create, edit, and manage multiple alarms with repeat options
- **Timer**: Countdown timer with visual progress indicator
- **World Time**: Switch between different time zones instantly
- **Dark/Light Theme**: Toggle between themes for comfortable viewing
- **Responsive Design**: Works seamlessly on mobile, tablet, and desktop

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Build Tool**: Vite
- **Icons**: Lucide React
- **Storage**: localStorage for persistence

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Opens the app at `http://localhost:3000`

## Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/        # React components
│   ├── Clock.tsx     # Main clock display
│   ├── Alarms.tsx    # Alarm management
│   ├── Timer.tsx     # Timer functionality
│   └── WorldTime.tsx # Time zone selector
├── services/         # Business logic
│   ├── AlarmService.ts
│   ├── TimerService.ts
│   └── WorldTimeService.ts
├── types/            # TypeScript definitions
├── hooks/            # Custom React hooks
├── utils/            # Utility functions
├── App.tsx           # Main application
└── main.tsx          # Entry point
```

## Features in Detail

### Digital Clock
- 12/24-hour format toggle
- Date display with weekday
- Smooth digit transitions
- Time zone aware

### Alarms
- Multiple alarm support
- Repeat options: Daily, Weekdays, Custom
- Custom labels
- Toggle on/off
- Snooze functionality
- Persistent storage

### Timer
- Hour/Minute/Second input
- Start, Pause, Resume, Reset controls
- Circular progress animation
- Alert sound when complete

### World Time
- Select from 400+ time zones
- Instant clock update
- UTC offset display
- DST handling

## License

MIT
