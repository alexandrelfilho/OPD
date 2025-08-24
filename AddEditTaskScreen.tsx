import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

interface AddEditTaskScreenProps {
  setActiveScreen: (screen: 'tasks') => void;
}

const AddEditTaskScreen: React.FC<AddEditTaskScreenProps> = ({ setActiveScreen }) => {
  // Estados para gerenciar os inputs
  const [activity, setActivity] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [isNotified, setIsNotified] = useState(false);

  const handleSave = () => {
    // Lógica para salvar a atividade
    // Por enquanto, apenas retorna para a tela de atividades
    setActiveScreen('tasks');
  };

  const handleRemove = () => {
    // Lógica para remover a atividade
    // Por enquanto, apenas retorna para a tela de atividades
    setActiveScreen('tasks');
  };

  return (
    <View style={styles.container}>
      {/* Botão para voltar à tela de atividades */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setActiveScreen('tasks')}
      >
        <FontAwesome5 name="arrow-left" size={24} color="#333" />
      </TouchableOpacity>

      <Text style={styles.title}>Adicionar/Editar Atividade</Text>

      {/* Inputs para nome, data e horário */}
      <TextInput
        style={styles.input}
        placeholder="Nome da Atividade"
        value={activity}
        onChangeText={setActivity}
      />
      <TextInput
        style={styles.input}
        placeholder="Data (DD/MM/AAAA)"
        value={date}
        onChangeText={setDate}
      />
      <TextInput
        style={styles.input}
        placeholder="Horário (HH:MM)"
        value={time}
        onChangeText={setTime}
      />

      {/* Checkbox de notificação */}
      <TouchableOpacity style={styles.checkboxContainer} onPress={() => setIsNotified(!isNotified)}>
        <View style={[styles.checkbox, isNotified && styles.checkboxChecked]}>
          {isNotified && <Text style={styles.checkmark}>✓</Text>}
        </View>
        <Text style={styles.checkboxText}>
          Começar a me notificar uma semana antes da atividade.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={[styles.button, styles.removeButton]} onPress={handleRemove}>
        <Text style={styles.buttonText}>Remover</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  backButton: {
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 15,
    marginBottom: 15,
    fontSize: 16,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderWidth: 2,
    borderColor: '#ccc',
    marginRight: 10,
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxChecked: {
    backgroundColor: '#007AFF',
    borderColor: '#007AFF',
  },
  checkmark: {
    color: '#fff',
    fontSize: 16,
  },
  checkboxText: {
    fontSize: 14,
    color: '#555',
    flex: 1,
  },
  button: {
    padding: 15,
    borderRadius: 30,
    alignItems: 'center',
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
  saveButton: {
    backgroundColor: '#d8f0d8',
    borderWidth: 2,
    borderColor: '#7dd87d',
  },
  removeButton: {
    backgroundColor: '#fbe2e3',
    borderWidth: 2,
    borderColor: '#f7b1b6',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddEditTaskScreen;
