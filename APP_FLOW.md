# CleanCadence - App Flow & Screen Descriptions

## Navigation Structure

```
Bottom Tab Navigator
├── Today (HomeScreen)
├── All Tasks (TasksStack)
│   ├── All Tasks List (AllTasksScreen)
│   └── Add Task Modal (AddTaskScreen)
├── Rooms (RoomsStack)
│   ├── Rooms Grid (RoomsScreen)
│   ├── Room Detail (RoomDetailScreen)
│   └── Add Room Modal (AddRoomScreen)
└── Settings (SettingsScreen)
```

## Screen-by-Screen Flow

### 1. Today Screen (Home)

**Purpose**: Quick overview of what needs attention

**Layout**:
```
┌─────────────────────────────┐
│ Good morning                │
│ Thursday, December 4        │
├─────────────────────────────┤
│                             │
│ ⚠️ Overdue                  │
│ ┌─────────────────────────┐ │
│ │ Dust surfaces       [✓] │ │
│ │ 🛏️ Bedroom              │ │
│ │ 1 day overdue           │ │
│ └─────────────────────────┘ │
│                             │
│ 📅 Due Today                │
│ ┌─────────────────────────┐ │
│ │ Clean toilet        [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ Today                   │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ Clean microwave     [✓] │ │
│ │ 🍳 Kitchen              │ │
│ │ Today                   │ │
│ └─────────────────────────┘ │
│                             │
│ 🔜 Coming Up                │
│ ┌─────────────────────────┐ │
│ │ Wash bath mats      [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ In 1 day                │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Features**:
- Time-based greeting
- Sections auto-hide when empty
- Pull-to-refresh
- Tap checkmark to complete task
- Shows "All caught up!" when no tasks

---

### 2. All Tasks Screen

**Purpose**: View and manage all tasks with sorting

**Layout**:
```
┌─────────────────────────────┐
│ All Tasks              [☰]  │
├─────────────────────────────┤
│ Sort by:                    │
│ [Room] [Due Date] [A-Z]     │
├─────────────────────────────┤
│                             │
│ Bathroom                    │
│ ┌─────────────────────────┐ │
│ │ Clean toilet        [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ Today                   │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ Wash bath mats      [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ In 1 day                │ │
│ └─────────────────────────┘ │
│                             │
│ Kitchen                     │
│ ┌─────────────────────────┐ │
│ │ Clean microwave     [✓] │ │
│ │ 🍳 Kitchen              │ │
│ │ Today                   │ │
│ └─────────────────────────┘ │
│                             │
│                         [+] │
└─────────────────────────────┘
```

**Features**:
- Three sorting modes (Room, Due Date, A-Z)
- Grouped by room when sorted by room
- Floating + button to add tasks
- Each task shows room badge and due status

---

### 3. Add Task Screen (Modal)

**Purpose**: Create a new cleaning task

**Layout**:
```
┌─────────────────────────────┐
│ ← Add Task                  │
├─────────────────────────────┤
│                             │
│ Task Name *                 │
│ ┌─────────────────────────┐ │
│ │ e.g., Clean toilet      │ │
│ └─────────────────────────┘ │
│                             │
│ Description (Optional)      │
│ ┌─────────────────────────┐ │
│ │ Add details...          │ │
│ │                         │ │
│ └─────────────────────────┘ │
│                             │
│ Room *                      │
│ [🚿 Bathroom] [🍳 Kitchen]  │
│ [🛏️ Bedroom] [🛋️ Living]   │
│                             │
│ Repeat Every                │
│ [Daily] [Every 3 days]      │
│ [Weekly] [Bi-weekly]        │
│ [Monthly] [Custom]          │
│                             │
│ ┌─────────────────────────┐ │
│ │      Add Task           │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Features**:
- Visual room selector
- Cadence presets
- Custom day input
- Form validation
- Instant room color preview

---

### 4. Rooms Screen

**Purpose**: Manage rooms and view room-specific tasks

**Layout**:
```
┌─────────────────────────────┐
│ Rooms                  [☰]  │
├─────────────────────────────┤
│                             │
│  ┌───────────┐ ┌──────────┐│
│  │    🚿     │ │    🍳    ││
│  │  Bathroom │ │  Kitchen ││
│  │  3 tasks  │ │  3 tasks ││
│  └───────────┘ └──────────┘│
│                             │
│  ┌───────────┐ ┌──────────┐│
│  │    🛏️     │ │    🛋️    ││
│  │  Bedroom  │ │  Living  ││
│  │  3 tasks  │ │  2 tasks ││
│  └───────────┘ └──────────┘│
│                             │
│                             │
│                         [+] │
└─────────────────────────────┘
```

**Features**:
- Grid layout
- Colored borders matching room colors
- Task count per room
- Tap to view room details
- Long-press to delete
- Floating + button to add rooms

---

### 5. Room Detail Screen

**Purpose**: View all tasks for a specific room

**Layout**:
```
┌─────────────────────────────┐
│ ← Bathroom                  │
├─────────────────────────────┤
│                             │
│        ┌─────────┐          │
│        │   🚿    │          │
│        └─────────┘          │
│        Bathroom             │
│        3 tasks              │
│                             │
├─────────────────────────────┤
│                             │
│ ┌─────────────────────────┐ │
│ │ Clean toilet        [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ Today                   │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ Wash bath mats      [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ In 1 day                │ │
│ └─────────────────────────┘ │
│ ┌─────────────────────────┐ │
│ │ Descale shower head [✓] │ │
│ │ 🚿 Bathroom             │ │
│ │ In 2 days               │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Features**:
- Room header with icon and color
- All tasks for that room
- Same task completion functionality
- Empty state if no tasks

---

### 6. Add Room Screen (Modal)

**Purpose**: Create a new room

**Layout**:
```
┌─────────────────────────────┐
│ ← Add Room                  │
├─────────────────────────────┤
│                             │
│        ┌─────────┐          │
│        │   🚿    │          │
│        └─────────┘          │
│        Room Name            │
│                             │
│ Room Name *                 │
│ ┌─────────────────────────┐ │
│ │ e.g., Garage            │ │
│ └─────────────────────────┘ │
│                             │
│ Icon                        │
│ [🚿][🍳][🛏️][🛋️][🧺][🏡] │
│ [🪴][🚪][🪟][📚][💼][🎮] │
│                             │
│ Color                       │
│ [●][●][●][●][●][●][●][●]   │
│                             │
│ ┌─────────────────────────┐ │
│ │      Add Room           │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Features**:
- Live preview at top
- 12 emoji icon options
- 8 color options
- Preview updates in real-time
- Form validation

---

### 7. Settings Screen

**Purpose**: App info and data management

**Layout**:
```
┌─────────────────────────────┐
│ Settings               [☰]  │
├─────────────────────────────┤
│                             │
│ APP INFORMATION             │
│ ┌─────────────────────────┐ │
│ │ CleanCadence            │ │
│ │ Version 1.0.0           │ │
│ │ Track your household    │ │
│ │ cleaning tasks...       │ │
│ └─────────────────────────┘ │
│                             │
│ DATA MANAGEMENT             │
│ ┌─────────────────────────┐ │
│ │ 🔄 Reset All Data     → │ │
│ └─────────────────────────┘ │
│                             │
│ ABOUT                       │
│ ┌─────────────────────────┐ │
│ │ CleanCadence helps you  │ │
│ │ maintain a clean home   │ │
│ │ by tracking cleaning    │ │
│ │ tasks with customizable │ │
│ │ repeating schedules...  │ │
│ └─────────────────────────┘ │
│                             │
└─────────────────────────────┘
```

**Features**:
- App version display
- Reset data with confirmation
- About section

---

## User Flows

### Complete a Task
1. User sees task in "Due Today"
2. User taps checkmark button
3. Alert shows: "Nice! Next due in 7 days"
4. Task disappears from view
5. Task rescheduled for next occurrence
6. Data automatically saved

### Add a New Task
1. User taps + button in All Tasks
2. Modal opens (Add Task Screen)
3. User fills in task details
4. User selects room (visual selector)
5. User selects cadence (preset or custom)
6. User taps "Add Task"
7. Modal closes
8. New task appears in list
9. Data automatically saved

### Add a New Room
1. User taps + button in Rooms
2. Modal opens (Add Room Screen)
3. User enters room name
4. User selects icon (emoji grid)
5. User selects color (color picker)
6. Preview updates in real-time
7. User taps "Add Room"
8. Modal closes
9. New room appears in grid
10. Data automatically saved

### View Room Tasks
1. User taps room card
2. Room Detail Screen opens
3. User sees all tasks for that room
4. User can complete tasks
5. User taps back to return to grid

### Sort Tasks
1. User goes to All Tasks
2. User taps sort button (Room/Due Date/A-Z)
3. Tasks re-organize instantly
4. Room sort shows grouped sections
5. Due Date sort shows chronological order
6. A-Z sort shows alphabetical order

### Reset Data
1. User goes to Settings
2. User taps "Reset All Data"
3. Confirmation alert appears
4. User confirms
5. All data cleared
6. Sample data restored
7. Success message shown

## Color System

### Room Colors (8 options)
- 🔵 Blue (#3b82f6)
- 🟢 Green (#10b981)
- 🟣 Purple (#8b5cf6)
- 🟠 Orange (#f59e0b)
- 🔴 Red (#ef4444)
- 🔷 Teal (#14b8a6) - Primary accent
- 🟣 Pink (#ec4899)
- 🔵 Indigo (#6366f1)

### Status Colors
- ✅ Due Today: Teal (#14b8a6)
- ⚠️ Overdue: Red (#ef4444)
- 📅 Coming Up: Gray (#6b7280)

### UI Colors
- Background: #f9fafb (light gray)
- Cards: #ffffff (white)
- Text Primary: #1f2937 (dark gray)
- Text Secondary: #6b7280 (medium gray)
- Borders: #e5e7eb (light gray)

## Typography

- **Headers**: 28px, bold
- **Section Titles**: 18px, bold
- **Task Titles**: 16px, semibold
- **Body Text**: 14px, regular
- **Metadata**: 12px, medium

## Spacing

- Card padding: 16px
- Screen padding: 16px
- Card margin: 12px bottom
- Section margin: 24px top
- Button padding: 16px
- Icon container: 64px circle

## Animations

### Task Completion
- Scale animation (0 → 1)
- Fade out (opacity 1 → 0)
- Duration: ~500ms total

### Navigation
- Native navigation transitions
- Modal slide up presentation

### Interactions
- Button press feedback
- Card tap feedback
- Smooth scrolling

## Empty States

### No Tasks Due
- Icon: 🎉
- Title: "All caught up!"
- Message: "You have no tasks due today..."

### No Tasks in Room
- Icon: Room emoji
- Title: "No tasks in [Room Name]"
- Message: "Add tasks to this room..."

### No Tasks at All
- Icon: 📝
- Title: "No tasks yet"
- Message: "Tap the + button to add..."

## Success Messages

- Task Complete: "Nice! Next due in X days"
- Task Added: (Silent, shows in list)
- Room Added: (Silent, shows in grid)
- Data Reset: "All data has been reset to defaults"

## Design Philosophy

1. **Clarity**: Clear visual hierarchy and labels
2. **Feedback**: Immediate response to user actions
3. **Simplicity**: Minimal clicks to complete tasks
4. **Visual**: Color-coded organization
5. **Forgiving**: Easy to undo (delete rooms/tasks)
6. **Delightful**: Satisfying completion animations
7. **Consistent**: Same patterns throughout
8. **Mobile-First**: Touch-friendly tap targets

This app is designed to make cleaning task management effortless and even enjoyable!
