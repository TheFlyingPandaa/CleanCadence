import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { TaskCard } from '../components/TaskCard';
import { EmptyState } from '../components/EmptyState';
import { Ionicons } from '@expo/vector-icons';

type SortBy = 'room' | 'dueDate' | 'alphabetical';

export const AllTasksScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { tasks, rooms, completeTask, deleteTask } = useStore();
  const [sortBy, setSortBy] = useState<SortBy>('room');

  const handleCompleteTask = (taskId: string, taskTitle: string, cadenceDays: number) => {
    completeTask(taskId);
    const daysText = cadenceDays === 1 ? '1 day' : `${cadenceDays} days`;
    Alert.alert('Nice!', `Task completed! Next due in ${daysText}`);
  };

  const handleDeleteTask = (taskId: string, taskTitle: string) => {
    Alert.alert(
      'Delete Task',
      `Are you sure you want to delete "${taskTitle}"?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => deleteTask(taskId),
        },
      ]
    );
  };

  const getSortedTasks = () => {
    const tasksCopy = [...tasks];

    switch (sortBy) {
      case 'room':
        return tasksCopy.sort((a, b) => {
          const roomA = rooms.find((r) => r.id === a.roomId);
          const roomB = rooms.find((r) => r.id === b.roomId);
          return (roomA?.name || '').localeCompare(roomB?.name || '');
        });
      case 'dueDate':
        return tasksCopy.sort((a, b) => a.nextDueAt.getTime() - b.nextDueAt.getTime());
      case 'alphabetical':
        return tasksCopy.sort((a, b) => a.title.localeCompare(b.title));
      default:
        return tasksCopy;
    }
  };

  const groupedTasks = () => {
    const sorted = getSortedTasks();
    if (sortBy !== 'room') return { All: sorted };

    const grouped: { [key: string]: typeof tasks } = {};
    sorted.forEach((task) => {
      const room = rooms.find((r) => r.id === task.roomId);
      const roomName = room?.name || 'Unknown';
      if (!grouped[roomName]) {
        grouped[roomName] = [];
      }
      grouped[roomName].push(task);
    });
    return grouped;
  };

  const taskGroups = groupedTasks();

  return (
    <View style={styles.container}>
      <View style={styles.filterBar}>
        <Text style={styles.filterLabel}>Sort by:</Text>
        <View style={styles.filterButtons}>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'room' && styles.filterButtonActive]}
            onPress={() => setSortBy('room')}
          >
            <Text style={[styles.filterButtonText, sortBy === 'room' && styles.filterButtonTextActive]}>
              Room
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'dueDate' && styles.filterButtonActive]}
            onPress={() => setSortBy('dueDate')}
          >
            <Text style={[styles.filterButtonText, sortBy === 'dueDate' && styles.filterButtonTextActive]}>
              Due Date
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.filterButton, sortBy === 'alphabetical' && styles.filterButtonActive]}
            onPress={() => setSortBy('alphabetical')}
          >
            <Text style={[styles.filterButtonText, sortBy === 'alphabetical' && styles.filterButtonTextActive]}>
              A-Z
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.scrollView}>
        {tasks.length === 0 ? (
          <EmptyState
            icon="📝"
            title="No tasks yet"
            message="Tap the + button to add your first cleaning task"
          />
        ) : (
          Object.entries(taskGroups).map(([groupName, groupTasks]) => (
            <View key={groupName} style={styles.section}>
              {sortBy === 'room' && (
                <Text style={styles.sectionTitle}>{groupName}</Text>
              )}
              {groupTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  room={rooms.find((r) => r.id === task.roomId)}
                  onComplete={() => handleCompleteTask(task.id, task.title, task.cadenceDays)}
                  onDelete={() => handleDeleteTask(task.id, task.title)}
                />
              ))}
            </View>
          ))
        )}
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddTask')}
      >
        <Ionicons name="add" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  filterBar: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  filterLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 8,
    fontWeight: '600',
  },
  filterButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    backgroundColor: '#f3f4f6',
  },
  filterButtonActive: {
    backgroundColor: '#14b8a6',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  scrollView: {
    flex: 1,
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 12,
  },
  fab: {
    position: 'absolute',
    right: 20,
    bottom: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#14b8a6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 8,
  },
});
