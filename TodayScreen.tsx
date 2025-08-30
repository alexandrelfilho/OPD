import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

interface ITask {
  id: string;
  activity: string;
  date: string;
  time: string;
}

interface TodayScreenProps {
  setActiveScreen: (screen: 'main') => void;
}

const TodayScreen: React.FC<TodayScreenProps> = ({ setActiveScreen }) => {
  const [tasks, setTasks] = useState<ITask[]>([
    { id: '1', activity: 'Reunião famil', date: '30/08/25', time: '14h' },
    { id: '2', activity: 'Churrasco', date: '30/08/25', time: '19h' },
    { id: '3', activity: 'Pilates', date: '30/08/25', time: '10h' },
  ]);

  const renderItem = ({ item }: { item: ITask }) => (
    <View style={styles.taskItem}>
      <View style={styles.taskTextContainer}>
        <Text style={styles.taskName}>{item.activity}</Text>
        <Text style={styles.taskTime}>{item.time}</Text>
      </View>
      <FontAwesome5 name="chevron-right" size={16} color="#ccc" />
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Atividades de Hoje</Text>
      </View>
      {tasks.length > 0 ? (
        <FlatList
          data={tasks}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você não tem atividades para hoje.</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#f5f5f5',
  },
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  list: {
    flex: 1,
  },
  taskItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#fff',
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  taskTextContainer: {
    flex: 1,
  },
  taskName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  taskTime: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
});

export default TodayScreen;