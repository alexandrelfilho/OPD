import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

interface ITask {
  id: string;
  activity: string;
  date: string;
  time: string;
}

interface ThisMonthScreenProps {
  setActiveScreen: (screen: 'main') => void;
}

const ThisMonthScreen: React.FC<ThisMonthScreenProps> = ({ setActiveScreen }) => {
  const [monthlyTasks, setMonthlyTasks] = useState([
    {
      title: 'Semana 1',
      data: [
        { id: '1', activity: 'Reunião do projeto', date: '04/09/25', time: '10:00' },
        { id: '2', activity: 'Almoço com o cliente', date: '05/09/25', time: '12:00' },
      ],
    },
    {
      title: 'Semana 2',
      data: [
        { id: '3', activity: 'Preparar relatório', date: '11/09/25', time: '09:00' },
        { id: '4', activity: 'Consulta de rotina', date: '12/09/25', time: '15:00' },
      ],
    },
    {
      title: 'Semana 3',
      data: [
        { id: '5', activity: 'Evento da empresa', date: '19/09/25', time: '18:00' },
      ],
    },
  ]);

  const renderSection = ({ item }: { item: { title: string; data: ITask[] } }) => (
    <View style={styles.sectionContainer}>
      <Text style={styles.sectionTitle}>{item.title}</Text>
      <FlatList
        data={item.data}
        renderItem={({ item: task }) => (
          <View style={styles.taskItem}>
            <View style={styles.taskTextContainer}>
              <Text style={styles.taskName}>{task.activity}</Text>
              <Text style={styles.taskDate}>Dia {task.date}</Text>
            </View>
            <FontAwesome5 name="chevron-right" size={16} color="#ccc" />
          </View>
        )}
        keyExtractor={(task) => task.id}
      />
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.mainTitle}>Atividades do Mês</Text>
      {monthlyTasks.length > 0 ? (
        <FlatList
          data={monthlyTasks}
          renderItem={renderSection}
          keyExtractor={(item, index) => item.title + index}
          style={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você não tem atividades agendadas para este mês.</Text>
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
  mainTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  sectionContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#555',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    paddingBottom: 5,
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
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  taskDate: {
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

export default ThisMonthScreen;