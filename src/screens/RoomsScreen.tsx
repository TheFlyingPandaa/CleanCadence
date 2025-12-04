import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { Ionicons } from '@expo/vector-icons';

export const RoomsScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { rooms, tasks, deleteRoom } = useStore();

  const getTaskCountForRoom = (roomId: string) => {
    return tasks.filter((task) => task.roomId === roomId).length;
  };

  const handleDeleteRoom = (roomId: string, roomName: string) => {
    const taskCount = getTaskCountForRoom(roomId);
    const message = taskCount > 0
      ? `This will also delete ${taskCount} task(s) in this room. Are you sure?`
      : 'Are you sure you want to delete this room?';

    Alert.alert('Delete Room', message, [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Delete',
        style: 'destructive',
        onPress: () => deleteRoom(roomId),
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.grid}>
          {rooms.map((room) => {
            const taskCount = getTaskCountForRoom(room.id);
            return (
              <View key={room.id} style={styles.roomCardWrapper}>
                <TouchableOpacity
                  style={[styles.roomCard, { borderColor: room.color }]}
                  onPress={() => navigation.navigate('RoomDetail', { room })}
                >
                  <View style={[styles.iconContainer, { backgroundColor: room.color + '20' }]}>
                    <Text style={styles.icon}>{room.icon}</Text>
                  </View>
                  <Text style={styles.roomName}>{room.name}</Text>
                  <Text style={styles.taskCount}>
                    {taskCount} {taskCount === 1 ? 'task' : 'tasks'}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.deleteButton}
                  onPress={() => handleDeleteRoom(room.id, room.name)}
                >
                  <Ionicons name="trash-outline" size={16} color="#ef4444" />
                </TouchableOpacity>
              </View>
            );
          })}
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        onPress={() => navigation.navigate('AddRoom')}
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
  scrollView: {
    flex: 1,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 8,
  },
  roomCardWrapper: {
    width: '48%',
    margin: '1%',
    position: 'relative',
  },
  roomCard: {
    width: '100%',
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  deleteButton: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#fee2e2',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  icon: {
    fontSize: 32,
  },
  roomName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 4,
    textAlign: 'center',
  },
  taskCount: {
    fontSize: 12,
    color: '#6b7280',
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
