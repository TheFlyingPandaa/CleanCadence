import React, { useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  RefreshControl,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { TaskCard } from '../components/TaskCard';
import { EmptyState } from '../components/EmptyState';
import { startOfDay } from 'date-fns';
import { getDueStatus } from '../utils/dateUtils';

export const HomeScreen: React.FC = () => {
  const { tasks, rooms, loadData, completeTask, isLoading } = useStore();
  const [refreshing, setRefreshing] = React.useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  const handleCompleteTask = (taskId: string, taskTitle: string, cadenceDays: number) => {
    completeTask(taskId);
    const daysText = cadenceDays === 1 ? '1 day' : `${cadenceDays} days`;
    Alert.alert('Nice!', `Task completed! Next due in ${daysText}`);
  };

  const today = startOfDay(new Date());

  const overdueTasks = tasks.filter((task) => {
    const { isOverdue } = getDueStatus(task.nextDueAt);
    return isOverdue;
  });

  const dueTodayTasks = tasks.filter((task) => {
    const { isDueToday } = getDueStatus(task.nextDueAt);
    return isDueToday;
  });

  const comingUpTasks = tasks.filter((task) => {
    const { isDueSoon, isOverdue, isDueToday } = getDueStatus(task.nextDueAt);
    return isDueSoon && !isOverdue && !isDueToday;
  });

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    });
  };

  if (isLoading) {
    return (
      <View style={styles.container}>
        <Text>Loading...</Text>
      </View>
    );
  }

  const hasAnyTasks = overdueTasks.length > 0 || dueTodayTasks.length > 0 || comingUpTasks.length > 0;

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>{getGreeting()}</Text>
        <Text style={styles.date}>{formatDate(new Date())}</Text>
      </View>

      {!hasAnyTasks && (
        <EmptyState
          icon="🎉"
          title="All caught up!"
          message="You have no tasks due today. Great job keeping up with your cleaning routine!"
        />
      )}

      {overdueTasks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Overdue</Text>
          {overdueTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              room={rooms.find((r) => r.id === task.roomId)}
              onComplete={() => handleCompleteTask(task.id, task.title, task.cadenceDays)}
            />
          ))}
        </View>
      )}

      {dueTodayTasks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>📅 Due Today</Text>
          {dueTodayTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              room={rooms.find((r) => r.id === task.roomId)}
              onComplete={() => handleCompleteTask(task.id, task.title, task.cadenceDays)}
            />
          ))}
        </View>
      )}

      {comingUpTasks.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔜 Coming Up</Text>
          {comingUpTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              room={rooms.find((r) => r.id === task.roomId)}
              onComplete={() => handleCompleteTask(task.id, task.title, task.cadenceDays)}
            />
          ))}
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  greeting: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#6b7280',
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
});
