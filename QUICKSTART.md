# Quick Start Guide

## Running the App

### Option 1: Using Expo Go (Easiest)

1. Install Expo Go on your phone:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play Store](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. Start the development server:
   ```bash
   cd CleanCadence
   npm start
   ```

3. Scan the QR code:
   - iOS: Use your camera app
   - Android: Use the Expo Go app

### Option 2: Using Android Emulator

1. Make sure you have Android Studio installed with an emulator set up

2. Start the emulator

3. Run:
   ```bash
   cd CleanCadence
   npm run android
   ```

### Option 3: Using iOS Simulator (macOS only)

1. Make sure you have Xcode installed

2. Run:
   ```bash
   cd CleanCadence
   npm run ios
   ```

### Option 4: Web Browser

```bash
cd CleanCadence
npm run web
```

## First Time Setup

The app will automatically initialize with sample data including:
- 4 default rooms (Bathroom, Kitchen, Bedroom, Living Room)
- 9 sample cleaning tasks

## Troubleshooting

### Cache Issues

If you encounter any issues, try clearing the cache:
```bash
npm start -- --clear
```

### Dependencies Issues

If you get dependency errors, try:
```bash
rm -rf node_modules package-lock.json
npm install --legacy-peer-deps
```

### Port Already in Use

If port 8081 is already in use:
```bash
npm start -- --port 8082
```

## What to Try

1. **Check Today's Tasks**: Open the "Today" tab to see tasks due today
2. **Complete a Task**: Tap the checkmark on any task
3. **Add a Task**: Go to "All Tasks" and tap the + button
4. **Create a Room**: Go to "Rooms" and tap the + button
5. **View Room Details**: Tap on any room card to see its tasks
6. **Sort Tasks**: Try different sorting options in "All Tasks"
7. **Reset Data**: Go to Settings to reset all data to defaults

## App Structure

- **Today Tab**: Shows overdue, due today, and coming up tasks
- **All Tasks Tab**: View and manage all tasks with sorting options
- **Rooms Tab**: Manage rooms and view room-specific tasks
- **Settings Tab**: App information and data management

Enjoy keeping your home clean with CleanCadence!
