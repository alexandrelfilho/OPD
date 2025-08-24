import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

// Define a interface para uma conta
interface IBill {
  id: string;
  billName: string;
  dueDate: string;
  value: number;
}

interface BillsScreenProps {
  setActiveScreen: (screen: 'addEditBill') => void;
  onEditBill: (bill: IBill) => void;
  bills: IBill[];
}

const BillsScreen: React.FC<BillsScreenProps> = ({ setActiveScreen, onEditBill, bills }) => {
  // Renders each item in the bill list
  const renderItem = ({ item }: { item: IBill }) => (
    <TouchableOpacity onPress={() => onEditBill(item)}>
      <View style={styles.billItem}>
        <View style={styles.billTextContainer}>
          <Text style={styles.billName}>{item.billName}</Text>
          <Text style={styles.billDueDate}>Vencimento: Dia {item.dueDate}</Text>
        </View>
        <Text style={styles.billAmount}>
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(item.value)}
        </Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.title}>Minhas Contas</Text>
        <TouchableOpacity style={styles.addButton} onPress={() => setActiveScreen('addEditBill')}>
          <FontAwesome5 name="plus" size={24} color="#fff" />
        </TouchableOpacity>
      </View>
      {bills.length > 0 ? (
        <FlatList
          data={bills}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          style={styles.list}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyText}>Você ainda não tem contas cadastradas.</Text>
          <Text style={styles.emptyText}>Clique no botão '+' para adicionar uma nova conta.</Text>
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
    borderRadius: 30,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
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

export default BillsScreen;
