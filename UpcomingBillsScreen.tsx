import React, { useMemo } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { format } from 'date-fns';

interface IBill {
  id: string;
  billName: string;
  dueDate: string;
  value: number;
}

interface UpcomingBillsScreenProps {
  setActiveScreen: (screen: 'main') => void;
  bills: IBill[];
}

const UpcomingBillsScreen: React.FC<UpcomingBillsScreenProps> = ({ setActiveScreen, bills }) => {
  // Função para verificar se a data de vencimento está nos próximos 15 dias
  const isUpcoming = (dueDate: string) => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const dueDay = parseInt(dueDate, 10);

    let nextDueDate = new Date(currentYear, currentMonth, dueDay);

    // Se a data de vencimento já passou neste mês, use o próximo mês
    if (nextDueDate < today) {
      nextDueDate = new Date(currentYear, currentMonth + 1, dueDay);
    }

    const diffInDays = Math.ceil((nextDueDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return diffInDays <= 15 && diffInDays >= 0;
  };

  // Filtra as contas que vencem nos próximos 15 dias
  const upcomingBills = useMemo(() => {
    return bills.filter(bill => isUpcoming(bill.dueDate));
  }, [bills]);

  const renderItem = ({ item }: { item: IBill }) => (
    <View style={styles.billItem}>
      <View style={styles.billTextContainer}>
        <Text style={styles.billName}>{item.billName}</Text>
        <Text style={styles.billDueDate}>Vencimento: Dia {item.dueDate}</Text>
      </View>
      <Text style={styles.billAmount}>
        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.value)}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contas Próximas do Vencimento</Text>
      {upcomingBills.length > 0 ? (
        <FlatList
          data={upcomingBills}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você não tem contas vencendo nos próximos 15 dias.</Text>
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
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  list: {
    flex: 1,
  },
  billItem: {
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
  billTextContainer: {
    flex: 1,
  },
  billName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  billDueDate: {
    fontSize: 14,
    color: '#666',
    marginTop: 5,
  },
  billAmount: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#007bff',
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
    marginBottom: 5,
  },
});

export default UpcomingBillsScreen;