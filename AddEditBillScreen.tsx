import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

// Define a interface para uma conta
interface IBill {
  id: string;
  billName: string;
  dueDate: string;
  value: number;
}

interface AddEditBillScreenProps {
  setActiveScreen: (screen: 'bills') => void;
  onSaveBill: (bill: Omit<IBill, 'id'>) => void;
  onRemoveBill: (billId: string) => void;
  selectedBill: IBill | null;
}

const AddEditBillScreen: React.FC<AddEditBillScreenProps> = ({ setActiveScreen, onSaveBill, onRemoveBill, selectedBill }) => {
  const [billName, setBillName] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [value, setValue] = useState('');

  // Preenche os campos com os dados da conta selecionada se ela existir
  useEffect(() => {
    if (selectedBill) {
      setBillName(selectedBill.billName);
      setDueDate(selectedBill.dueDate);
      setValue(
        new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })
          .format(selectedBill.value)
          .replace('R$', '')
          .trim()
      );
    } else {
      setBillName('');
      setDueDate('');
      setValue('');
    }
  }, [selectedBill]);

  // Salva a nova conta ou a conta editada e navega de volta
  const handleSave = () => {
    // Converte o valor formatado de volta para um número
    const numericValue = parseFloat(value.replace('R$', '').replace('.', '').replace(',', '.'));
    
    if (billName && dueDate && !isNaN(numericValue)) {
      onSaveBill({
        billName,
        dueDate,
        value: numericValue,
      });
      setActiveScreen('bills');
    }
  };

  // Remove a conta e navega de volta
  const handleRemove = () => {
    if (selectedBill) {
      onRemoveBill(selectedBill.id);
      setActiveScreen('bills');
    }
  };

  // Função para validar e definir o dia de vencimento
  const handleDueDateChange = (text: string) => {
    // Remove qualquer caractere que não seja um dígito
    const numericText = text.replace(/[^0-9]/g, '');
    const number = parseInt(numericText, 10);

    // Valida se o número está entre 1 e 31
    if (numericText === '' || (number >= 1 && number <= 31)) {
      setDueDate(numericText);
    }
  };

  // Função para validar e formatar o valor como moeda
  const handleValueChange = (text: string) => {
    // Remove tudo que não for dígito
    const numericText = text.replace(/[^0-9]/g, '');

    if (numericText.length === 0) {
      setValue('');
      return;
    }

    const paddedNumericText = numericText.padStart(3, '0');
    
    const cents = paddedNumericText.slice(-2);
    
    let reais = paddedNumericText.slice(0, -2);
    reais = parseInt(reais, 10).toString();

    reais = reais.replace(/\B(?=(\d{3})+(?!\d))/g, '.');

    const formattedValue = `R$ ${reais},${cents}`;
    setValue(formattedValue);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => setActiveScreen('bills')}
      >
        <FontAwesome5 name="arrow-left" size={24} color="#333" />
      </TouchableOpacity>
      <Text style={styles.title}>{selectedBill ? 'Editar Conta' : 'Adicionar Conta'}</Text>

      <TextInput
        style={styles.input}
        placeholder="Nome da conta"
        value={billName}
        onChangeText={setBillName}
      />
      <TextInput
        style={styles.input}
        placeholder="Dia de vencimento"
        value={dueDate}
        onChangeText={handleDueDateChange}
        keyboardType="numeric"
        maxLength={2}
      />
      <TextInput
        style={styles.input}
        placeholder="Valor (R$)"
        value={value}
        onChangeText={handleValueChange}
        keyboardType="numeric"
      />

      <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={handleSave}>
        <Text style={styles.buttonText}>Salvar</Text>
      </TouchableOpacity>
      
      {selectedBill && (
        <TouchableOpacity style={[styles.button, styles.removeButton]} onPress={handleRemove}>
          <Text style={styles.buttonText}>Remover</Text>
        </TouchableOpacity>
      )}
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

export default AddEditBillScreen;
