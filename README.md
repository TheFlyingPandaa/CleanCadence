# CleanCadence

A household cleaning task tracker with repeating schedules built with React Native and Expo.

## Features

- 📅 Track cleaning tasks with customizable repeating schedules (daily, weekly, monthly, custom)
- 🏠 Organize tasks by rooms with custom icons and colors
- ✅ Mark tasks as complete with satisfying animations
- 📊 View tasks due today, overdue, and coming up
- 🔄 Automatic rescheduling when tasks are completed
- 💾 Local data persistence with AsyncStorage
- 🎨 Clean, modern UI with minimalist design

## Tech Stack

- **React Native** with Expo (managed workflow)
- **TypeScript** for type safety
- **React Navigation** for bottom tab and stack navigation
- **Zustand** for state management
- **AsyncStorage** for local data persistence
- **date-fns** for date calculations
- **Expo Vector Icons** for iconography

## Getting Started

### Prerequisites

- Node.js (v14 or later)
- npm or yarn
- Expo CLI (optional, but recommended)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on your preferred platform:
```bash
npm run android  # For Android
npm run ios      # For iOS (macOS only)
npm run web      # For web browser
```

Or scan the QR code with the Expo Go app on your mobile device.

## Project Structure

```
CleanCadence/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── TaskCard.tsx
│   │   ├── EmptyState.tsx
│   │   └── CompletionAnimation.tsx
│   ├── models/          # TypeScript interfaces and types
│   │   └── types.ts
│   ├── navigation/      # Navigation configuration
│   │   └── AppNavigator.tsx
│   ├── screens/         # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── AllTasksScreen.tsx
│   │   ├── RoomsScreen.tsx
│   │   ├── RoomDetailScreen.tsx
│   │   ├── AddTaskScreen.tsx
│   │   ├── AddRoomScreen.tsx
│   │   └── SettingsScreen.tsx
│   ├── store/           # Zustand state management
│   │   └── useStore.ts
│   └── utils/           # Utility functions
│       └── dateUtils.ts
├── App.tsx              # Main app component
└── package.json
```

## Usage

### Adding a Task

1. Navigate to the "All Tasks" tab
2. Tap the floating "+" button
3. Enter task details:
   - Task name (required)
   - Description (optional)
   - Select a room
   - Choose a cadence (how often it repeats)
4. Tap "Add Task"

### Adding a Room

1. Navigate to the "Rooms" tab
2. Tap the floating "+" button
3. Enter room details:
   - Room name (required)
   - Select an icon
   - Choose a color
4. Tap "Add Room"

### Completing a Task

- Tap the checkmark button on any task card
- The task will be marked complete and automatically rescheduled based on its cadence
- You'll see a confirmation with the next due date

### Managing Rooms

- Long press on a room card to delete it
- Tap a room to view all tasks in that room
- Deleting a room will also delete all its associated tasks

## Sample Data

The app comes pre-populated with sample rooms and tasks:

**Rooms:**
- 🚿 Bathroom
- 🍳 Kitchen
- 🛏️ Bedroom
- 🛋️ Living Room

**Sample Tasks:**
- Clean toilet (weekly)
- Descale shower head (monthly)
- Wash bedsheets (weekly)
- Clean microwave (weekly)
- And more...

## Features in Detail

### Cadence Presets
- Daily (1 day)
- Every 3 days
- Weekly (7 days)
- Bi-weekly (14 days)
- Monthly (30 days)
- Custom (enter any number of days)

### Task Organization
- **Due Today**: Tasks that need to be done today
- **Overdue**: Tasks past their due date (highlighted in red)
- **Coming Up**: Tasks due in the next 7 days

### Sorting Options
On the All Tasks screen, you can sort by:
- Room (grouped by room)
- Due Date (earliest first)
- Alphabetical (A-Z)

## Resetting Data

If you want to start fresh:
1. Go to Settings
2. Tap "Reset All Data"
3. Confirm the action
4. All data will be cleared and sample data will be restored

## License

MIT

## Author

Built with Claude Code
