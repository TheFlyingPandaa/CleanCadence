import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import { useStore } from '../store/useStore';
import { CADENCE_PRESETS } from '../models/types';

export const AddTaskScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const { rooms, addTask } = useStore();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedRoomId, setSelectedRoomId] = useState(rooms[0]?.id || '');
  const [cadenceDays, setCadenceDays] = useState(7);
  const [showCustomCadence, setShowCustomCadence] = useState(false);
  const [customDays, setCustomDays] = useState('');

  const handleSubmit = () => {
    if (!title.trim()) {
      Alert.alert('Error', 'Please enter a task name');
      return;
    }

    if (!selectedRoomId) {
      Alert.alert('Error', 'Please select a room');
      return;
    }

    addTask({
      title: title.trim(),
      description: description.trim() || undefined,
      roomId: selectedRoomId,
      cadenceDays,
    });

    navigation.goBack();
  };

  const handleCadenceSelect = (days: number) => {
    setCadenceDays(days);
    setShowCustomCadence(false);
  };

  const handleCustomCadence = () => {
    setShowCustomCadence(true);
  };

  const handleCustomDaysChange = (text: string) => {
    setCustomDays(text);
    const days = parseInt(text);
    if (!isNaN(days) && days > 0) {
      setCadenceDays(days);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <View style={styles.formGroup}>
          <Text style={styles.label}>Task Name *</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Clean toilet"
            value={title}
            onChangeText={setTitle}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Description (Optional)</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Add any additional details..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={3}
          />
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Room *</Text>
          <View style={styles.roomGrid}>
            {rooms.map((room) => (
              <TouchableOpacity
                key={room.id}
                style={[
                  styles.roomOption,
                  selectedRoomId === room.id && styles.roomOptionSelected,
                  { borderColor: room.color },
                  selectedRoomId === room.id && { backgroundColor: room.color + '20' },
                ]}
                onPress={() => setSelectedRoomId(room.id)}
              >
                <Text style={styles.roomIcon}>{room.icon}</Text>
                <Text style={styles.roomOptionText}>{room.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        <View style={styles.formGroup}>
          <Text style={styles.label}>Repeat Every</Text>
          <View style={styles.cadenceGrid}>
            {CADENCE_PRESETS.map((preset) => (
              <TouchableOpacity
                key={preset.days}
                style={[
                  styles.cadenceOption,
                  cadenceDays === preset.days && !showCustomCadence && styles.cadenceOptionSelected,
                ]}
                onPress={() => handleCadenceSelect(preset.days)}
              >
                <Text
                  style={[
                    styles.cadenceText,
                    cadenceDays === preset.days && !showCustomCadence && styles.cadenceTextSelected,
                  ]}
                >
                  {preset.label}
                </Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity
              style={[
                styles.cadenceOption,
                showCustomCadence && styles.cadenceOptionSelected,
              ]}
              onPress={handleCustomCadence}
            >
              <Text
                style={[
                  styles.cadenceText,
                  showCustomCadence && styles.cadenceTextSelected,
                ]}
              >
                Custom
              </Text>
            </TouchableOpacity>
          </View>

          {showCustomCadence && (
            <View style={styles.customCadenceContainer}>
              <Text style={styles.customCadenceLabel}>Every</Text>
              <TextInput
                style={styles.customCadenceInput}
                placeholder="7"
                value={customDays}
                onChangeText={handleCustomDaysChange}
                keyboardType="number-pad"
              />
              <Text style={styles.customCadenceLabel}>days</Text>
            </View>
          )}
        </View>

        <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
          <Text style={styles.submitButtonText}>Add Task</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  form: {
    padding: 16,
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  input: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: '#1f2937',
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  textArea: {
    height: 80,
    textAlignVertical: 'top',
  },
  roomGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  roomOption: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 2,
    backgroundColor: 'white',
  },
  roomOptionSelected: {
    borderWidth: 2,
  },
  roomIcon: {
    fontSize: 20,
  },
  roomOptionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1f2937',
  },
  cadenceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  cadenceOption: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    backgroundColor: '#f3f4f6',
  },
  cadenceOptionSelected: {
    backgroundColor: '#14b8a6',
  },
  cadenceText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6b7280',
  },
  cadenceTextSelected: {
    color: 'white',
  },
  customCadenceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 12,
  },
  customCadenceLabel: {
    fontSize: 14,
    color: '#1f2937',
  },
  customCadenceInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#1f2937',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    width: 80,
    textAlign: 'center',
  },
  submitButton: {
    backgroundColor: '#14b8a6',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
