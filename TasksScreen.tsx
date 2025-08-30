import React from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { ITask } from './App'; // Importa a interface ITask de App.tsx

interface TasksScreenProps {
  setActiveScreen: (screen: 'main' | 'addEditTask') => void;
  onEditTask: (task: ITask) => void;
  tasks: ITask[];
}

const TasksScreen: React.FC<TasksScreenProps> = ({ setActiveScreen, onEditTask, tasks }) => {
  const renderItem = ({ item }: { item: ITask }) => (
    <TouchableOpacity
      style={styles.taskItem}
      onPress={() => onEditTask(item)}
    >
      <View style={styles.taskTextContainer}>
        <Text style={styles.taskName}>{item.activity}</Text>
        <Text style={styles.taskTime}>{item.date} às {item.time}</Text>
      </View>
      <FontAwesome5 name="chevron-right" size={16} color="#ccc" />
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Atividades</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setActiveScreen('addEditTask')}>
          <FontAwesome5 name="plus" size={16} color="#fff" />
        </TouchableOpacity>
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
          <Text style={styles.emptyText}>Você não tem atividades cadastradas.</Text>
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
  addButton: {
    backgroundColor: '#007bff',
    borderRadius: 20,
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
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

export default TasksScreen;