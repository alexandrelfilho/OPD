import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

// Importando todos os novos componentes de tela sem a extensão .tsx
import LoginScreen from './LoginScreen';
import MainScreen from './MainScreen';
import TasksScreen from './TasksScreen';
import AddEditTaskScreen from './AddEditTaskScreen';
import BillsScreen from './BillsScreen';
import AddEditBillScreen from './AddEditBillScreen';

// Define a interface para uma conta
interface IBill {
  id: string;
  billName: string;
  dueDate: string;
  value: number;
}

export default function App() {
  // Novo estado para rastrear qual tela está ativa, começando pela tela de login
  const [activeScreen, setActiveScreen] = useState<'login' | 'main' | 'tasks' | 'addEditTask' | 'bills' | 'addEditBill'>('login');
  
  // Estados globais para a foto de perfil e nome do usuário, gerenciados aqui e passados como props
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');

  // Novo estado para gerenciar a lista de contas
  const [bills, setBills] = useState<IBill[]>([]);
  // Novo estado para armazenar a conta selecionada para edição
  const [selectedBill, setSelectedBill] = useState<IBill | null>(null);

  // Função para adicionar ou editar uma conta
  const handleSaveBill = (billData: Omit<IBill, 'id'>) => {
    if (selectedBill) {
      // Se há uma conta selecionada, estamos editando
      setBills(
        bills.map((bill) =>
          bill.id === selectedBill.id ? { ...bill, ...billData } : bill
        )
      );
      setSelectedBill(null); // Limpa a conta selecionada
    } else {
      // Se não há conta selecionada, estamos adicionando uma nova
      const newBill = {
        ...billData,
        id: Date.now().toString(), // Cria um ID único para a nova conta
      };
      setBills([...bills, newBill]);
    }
  };

  // Função para remover uma conta
  const handleRemoveBill = (billId: string) => {
    setBills(bills.filter((bill) => bill.id !== billId));
    setSelectedBill(null);
  };

  // Função para abrir a tela de edição com a conta selecionada
  const handleEditBill = (bill: IBill) => {
    setSelectedBill(bill);
    setActiveScreen('addEditBill');
  };

  // Função para renderizar o cabeçalho dinamicamente com o botão de voltar
  const renderHeader = () => {
    // O cabeçalho não aparece na tela de login e no painel principal
    if (activeScreen === 'login' || activeScreen === 'main') {
      return null;
    }

    let title = '';
    let backScreen: 'main' | 'tasks' | 'bills' = 'main';

    // Lógica para definir o título e a tela de retorno
    switch (activeScreen) {
      case 'tasks':
        title = 'Atividades';
        backScreen = 'main';
        break;
      case 'addEditTask':
        title = 'Adicionar atividade';
        backScreen = 'tasks';
        break;
      case 'bills':
        title = 'Contas';
        backScreen = 'main';
        break;
      case 'addEditBill':
        title = selectedBill ? 'Editar conta' : 'Adicionar conta';
        backScreen = 'bills';
        break;
      default:
        break;
    }

    return (
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setActiveScreen(backScreen)} style={styles.backButton}>
          <Text style={styles.backButtonText}>{'<'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{title}</Text>
        <TouchableOpacity style={styles.menuButton}>
          <Text style={styles.menuButtonText}>...</Text>
        </TouchableOpacity>
      </View>
    );
  };

  const renderScreen = () => {
    switch (activeScreen) {
      case 'login':
        return <LoginScreen setActiveScreen={setActiveScreen} />;
      case 'main':
        return (
          <MainScreen
            setActiveScreen={setActiveScreen}
            userName={userName}
            setUserName={setUserName}
            profileImage={profileImage}
            setProfileImage={setProfileImage}
          />
        );
      case 'tasks':
        return <TasksScreen setActiveScreen={setActiveScreen} />;
      case 'addEditTask':
        return <AddEditTaskScreen setActiveScreen={setActiveScreen} />;
      case 'bills':
        return <BillsScreen setActiveScreen={setActiveScreen} onEditBill={handleEditBill} bills={bills} />;
      case 'addEditBill':
        return (
          <AddEditBillScreen
            setActiveScreen={setActiveScreen}
            onSaveBill={handleSaveBill}
            selectedBill={selectedBill}
            onRemoveBill={handleRemoveBill}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={styles.container}>
      {renderHeader()}
      {renderScreen()}
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 40,
    paddingHorizontal: 15,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: 'bold',
  },
  backButton: {
    padding: 10,
  },
  backButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  menuButton: {
    padding: 10,
  },
  menuButtonText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});
