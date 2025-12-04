import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { TaskCard } from '../components/TaskCard';
import { EmptyState } from '../components/EmptyState';
import { Room } from '../models/types';

export const RoomDetailScreen: React.FC<{ route: any }> = ({ route }) => {
  const { room } = route.params as { room: Room };
  const { tasks, rooms, completeTask } = useStore();

  const roomTasks = tasks.filter((task) => task.roomId === room.id);

  const handleCompleteTask = (taskId: string, taskTitle: string, cadenceDays: number) => {
    completeTask(taskId);
    const daysText = cadenceDays === 1 ? '1 day' : `${cadenceDays} days`;
    Alert.alert('Nice!', `Task completed! Next due in ${daysText}`);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={[styles.header, { backgroundColor: room.color + '20' }]}>
        <View style={[styles.iconContainer, { backgroundColor: room.color + '40' }]}>
          <Text style={styles.icon}>{room.icon}</Text>
        </View>
        <Text style={[styles.roomName, { color: room.color }]}>{room.name}</Text>
        <Text style={styles.taskCount}>
          {roomTasks.length} {roomTasks.length === 1 ? 'task' : 'tasks'}
        </Text>
      </View>

      <View style={styles.content}>
        {roomTasks.length === 0 ? (
          <EmptyState
            icon={room.icon}
            title={`No tasks in ${room.name}`}
            message="Add tasks to this room from the All Tasks screen"
          />
        ) : (
          roomTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              room={rooms.find((r) => r.id === task.roomId)}
              onComplete={() => handleCompleteTask(task.id, task.title, task.cadenceDays)}
            />
          ))
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
  },
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 40,
  },
  roomName: {
    fontSize: 28,
    fontWeight: '700',
    marginBottom: 4,
  },
  taskCount: {
    fontSize: 14,
    color: '#6b7280',
  },
  content: {
    padding: 16,
  },
});
