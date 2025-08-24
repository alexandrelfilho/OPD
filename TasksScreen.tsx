import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';

interface ITask {
  id: string;
  activity: string;
  date: string;
  time: string;
}

interface TasksScreenProps {
  setActiveScreen: (screen: 'addEditTask') => void;
}

const TasksScreen: React.FC<TasksScreenProps> = ({ setActiveScreen }) => {
  const [tasks, setTasks] = useState<ITask[]>([
    // Dados de exemplo
    { id: '1', activity: 'Reunião famil', date: '15/08/25', time: '14h' },
    { id: '2', activity: 'Churrasco', date: '12/09/25', time: '10h' },
    { id: '3', activity: 'Aula de Proje', date: '12/07/25', time: '10h' },
    { id: '4', activity: 'Pilates', date: '16/07/25', time: '19h' },
    { id: '5', activity: 'Almoço namo', date: '22/07/25', time: '12h' },
  ]);

  const renderHeader = () => (
    <View style={styles.tableHeader}>
      <Text style={[styles.headerCell, { flex: 3 }]}>Atividades</Text>
      <Text style={[styles.headerCell, { flex: 2 }]}>Data</Text>
      <Text style={[styles.headerCell, { flex: 2 }]}>Hora</Text>
    </View>
  );

  const renderItem = ({ item }: { item: ITask }) => (
    <View style={styles.tableRow}>
      <Text style={[styles.rowCell, { flex: 3 }]}>{item.activity}</Text>
      <Text style={[styles.rowCell, { flex: 2 }]}>{item.date}</Text>
      <Text style={[styles.rowCell, { flex: 2 }]}>{item.time}</Text>
    </View>
  );

  // Componente de rodapé que contém o botão de adicionar
  const renderFooter = () => (
    <TouchableOpacity
      style={styles.addButton}
      onPress={() => setActiveScreen('addEditTask')}
    >
      <Text style={styles.addButtonText}>Adicionar uma atividade</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {renderHeader()}
      <FlatList
        data={tasks}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.list}
        // Adiciona o botão como um rodapé da lista
        ListFooterComponent={renderFooter}
        // Garante que o último item da lista não seja coberto pelo botão, caso o botão flutuante seja usado no futuro
        contentContainerStyle={{ paddingBottom: 70 }}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 10,
    backgroundColor: '#fff',
  },
  tableHeader: {
    flexDirection: 'row',
    backgroundColor: '#e9e9e9',
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    marginBottom: 5,
  },
  headerCell: {
    fontWeight: 'bold',
    textAlign: 'center',
    fontSize: 16,
  },
  tableRow: {
    flexDirection: 'row',
    backgroundColor: '#f8f8f8',
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  rowCell: {
    textAlign: 'center',
    fontSize: 16,
    color: '#333',
  },
  list: {
    flex: 1,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#ccc',
    overflow: 'hidden',
    // Removemos a margem inferior fixa, pois o botão agora está dentro da lista
  },
  addButton: {
    backgroundColor: '#d8f0d8',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 15,
    borderWidth: 2,
    borderColor: '#7dd87d',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    marginTop: 10, // Adiciona um espaçamento entre o último item e o botão
    marginBottom: 70, // Adiciona a margem inferior de 70, como solicitado
  },
  addButtonText: {
    color: '#34a853',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TasksScreen;
