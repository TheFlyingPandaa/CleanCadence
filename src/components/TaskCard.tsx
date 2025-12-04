import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Task, Room } from '../models/types';
import { formatDueDate, getDueStatus } from '../utils/dateUtils';
import { Ionicons } from '@expo/vector-icons';

interface TaskCardProps {
  task: Task;
  room: Room | undefined;
  onComplete: () => void;
  onDelete?: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, room, onComplete, onDelete }) => {
  const { isOverdue, isDueToday } = getDueStatus(task.nextDueAt);
  const dueText = formatDueDate(task.nextDueAt);

  const getBorderColor = () => {
    if (isOverdue) return '#ef4444';
    if (isDueToday) return '#14b8a6';
    return '#e5e7eb';
  };

  return (
    <View style={[styles.container, { borderLeftColor: room?.color || '#e5e7eb' }]}>
      <View style={styles.content}>
        <View style={styles.leftContent}>
          <Text style={styles.title}>{task.title}</Text>
          {task.description && (
            <Text style={styles.description}>{task.description}</Text>
          )}
          <View style={styles.metaRow}>
            {room && (
              <View style={[styles.roomBadge, { backgroundColor: room.color + '20' }]}>
                <Text style={styles.roomIcon}>{room.icon}</Text>
                <Text style={[styles.roomName, { color: room.color }]}>
                  {room.name}
                </Text>
              </View>
            )}
            <Text
              style={[
                styles.dueText,
                isOverdue && styles.overdueText,
                isDueToday && styles.dueTodayText,
              ]}
            >
              {dueText}
            </Text>
          </View>
        </View>
        <View style={styles.actions}>
          <TouchableOpacity
            style={[
              styles.checkButton,
              { backgroundColor: room?.color || '#14b8a6' },
            ]}
            onPress={onComplete}
          >
            <Ionicons name="checkmark" size={24} color="white" />
          </TouchableOpacity>
          {onDelete && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={onDelete}
            >
              <Ionicons name="trash-outline" size={20} color="#ef4444" />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  content: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  leftContent: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  roomBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    gap: 4,
  },
  roomIcon: {
    fontSize: 12,
  },
  roomName: {
    fontSize: 12,
    fontWeight: '600',
  },
  dueText: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  overdueText: {
    color: '#ef4444',
    fontWeight: '600',
  },
  dueTodayText: {
    color: '#14b8a6',
    fontWeight: '600',
  },
  actions: {
    flexDirection: 'column',
    gap: 8,
  },
  checkButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fee2e2',
  },
});
