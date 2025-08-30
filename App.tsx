import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, TouchableOpacity } from 'react-native';
import React, { useState } from 'react';

// Importando todos os novos componentes de tela
import LoginScreen from './LoginScreen';
import MainScreen from './MainScreen';
import TasksScreen from './TasksScreen';
import AddEditTaskScreen from './AddEditTaskScreen';
import BillsScreen from './BillsScreen';
import AddEditBillScreen from './AddEditBillScreen';
import TodayScreen from './TodayScreen';
import ThisWeekScreen from './ThisWeekScreen';
import ThisMonthScreen from './ThisMonthScreen';
import UpcomingBillsScreen from './UpcomingBillsScreen';

// Define a interface para uma atividade
export interface ITask {
  id: string;
  activity: string;
  date: string;
  time: string;
}

// Define a interface para uma conta
interface IBill {
  id: string;
  billName: string;
  dueDate: string;
  value: number;
}

export default function App() {
  const [activeScreen, setActiveScreen] = useState<'login' | 'main' | 'tasks' | 'addEditTask' | 'bills' | 'addEditBill' | 'todayTasks' | 'weekTasks' | 'monthTasks' | 'upcomingBills'>('login');
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>('');

  // Estados para atividades e contas
  const [tasks, setTasks] = useState<ITask[]>([]);
  const [selectedTask, setSelectedTask] = useState<ITask | null>(null);
  const [bills, setBills] = useState<IBill[]>([]);
  const [selectedBill, setSelectedBill] = useState<IBill | null>(null);

  // Funções para gerenciar atividades
  const handleSaveTask = (taskData: Omit<ITask, 'id'>) => {
    if (selectedTask) {
      setTasks(
        tasks.map((task) =>
          task.id === selectedTask.id ? { ...task, ...taskData } : task
        )
      );
      setSelectedTask(null);
    } else {
      const newTask = {
        ...taskData,
        id: Date.now().toString(),
      };
      setTasks([...tasks, newTask]);
    }
  };

  const handleRemoveTask = (taskId: string) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
    setSelectedTask(null);
  };

  const handleEditTask = (task: ITask) => {
    setSelectedTask(task);
    setActiveScreen('addEditTask');
  };

  // Funções para gerenciar contas
  const handleSaveBill = (billData: Omit<IBill, 'id'>) => {
    if (selectedBill) {
      setBills(
        bills.map((bill) =>
          bill.id === selectedBill.id ? { ...bill, ...billData } : bill
        )
      );
      setSelectedBill(null);
    } else {
      const newBill = {
        ...billData,
        id: Date.now().toString(),
      };
      setBills([...bills, newBill]);
    }
  };

  const handleRemoveBill = (billId: string) => {
    setBills(bills.filter((bill) => bill.id !== billId));
    setSelectedBill(null);
  };

  const handleEditBill = (bill: IBill) => {
    setSelectedBill(bill);
    setActiveScreen('addEditBill');
  };

  const renderHeader = () => {
    if (activeScreen === 'login' || activeScreen === 'main') {
      return null;
    }

    let title = '';
    let backScreen: 'main' | 'tasks' | 'bills' | 'todayTasks' | 'weekTasks' | 'monthTasks' | 'upcomingBills' = 'main';

    switch (activeScreen) {
      case 'tasks':
        title = 'Atividades';
        backScreen = 'main';
        break;
      case 'addEditTask':
        title = selectedTask ? 'Editar atividade' : 'Adicionar atividade';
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
      case 'todayTasks':
        title = 'Atividades de Hoje';
        backScreen = 'main';
        break;
      case 'weekTasks':
        title = 'Atividades da Semana';
        backScreen = 'main';
        break;
      case 'monthTasks':
        title = 'Atividades do Mês';
        backScreen = 'main';
        break;
      case 'upcomingBills':
        title = 'Contas Próximas do Vencimento';
        backScreen = 'main';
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
        return <TasksScreen setActiveScreen={setActiveScreen} onEditTask={handleEditTask} tasks={tasks} />;
      case 'addEditTask':
        return (
          <AddEditTaskScreen
            setActiveScreen={setActiveScreen}
            onSaveTask={handleSaveTask}
            selectedTask={selectedTask}
            onRemoveTask={handleRemoveTask}
          />
        );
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
      case 'todayTasks':
        return <TodayScreen setActiveScreen={setActiveScreen} />;
      case 'weekTasks':
        return <ThisWeekScreen setActiveScreen={setActiveScreen} />;
      case 'monthTasks':
        return <ThisMonthScreen setActiveScreen={setActiveScreen} />;
      case 'upcomingBills':
        return <UpcomingBillsScreen setActiveScreen={setActiveScreen} bills={bills} />;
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