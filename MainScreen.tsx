import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, TouchableOpacity, Image, Modal } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

// Um ícone simples para o placeholder de foto de perfil
const ProfilePlaceholder = () => (
  <View style={styles.profilePlaceholder}>
    <Text style={styles.profilePlaceholderText}>👤</Text>
  </View>
);

// Define as props para o componente MainScreen
interface MainScreenProps {
  // Uma função para mudar a tela ativa, agora incluindo a tela de login
  setActiveScreen: (screen: 'tasks' | 'bills' | 'login' | 'todayTasks' | 'weekTasks' | 'monthTasks' | 'upcomingBills') => void;
  // Estado para o nome do usuário
  userName: string;
  // Função para atualizar o nome do usuário
  setUserName: (name: string) => void;
  // Estado para a URI da foto de perfil
  profileImage: string | null;
  // Função para atualizar a foto de perfil
  setProfileImage: (uri: string | null) => void;
}

const MainScreen: React.FC<MainScreenProps> = ({
  setActiveScreen,
  userName,
  setUserName,
  profileImage,
  setProfileImage
}) => {
  // Estado para controlar a visibilidade do modal de logout
  const [isLogoutModalVisible, setLogoutModalVisible] = useState(false);

  // Função para lidar com a seleção de imagem
  const pickImage = async () => {
    // IMPORTANTE: Substituir `alert` por um modal customizado
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      console.log('Desculpe, precisamos de permissão para acessar sua galeria!');
      return;
    }

    let result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled && result.assets && result.assets.length > 0) {
      setProfileImage(result.assets[0].uri);
    }
  };

  // Função para lidar com o logout
  const handleLogout = () => {
    // Fecha o modal e muda para a tela de login
    setLogoutModalVisible(false);
    setActiveScreen('login');
  };

  return (
    <View style={styles.container}>
      {/* Botão de menu no canto superior direito para deslogar */}
      <TouchableOpacity
        style={styles.menuButton}
        onPress={() => setLogoutModalVisible(true)}
      >
        <Text style={styles.menuButtonText}>...</Text>
      </TouchableOpacity>
      
      {/* Seção de perfil com foto e nome */}
      <View style={styles.profileSection}>
        <TouchableOpacity onPress={pickImage} style={styles.profileImageContainer}>
          {profileImage ? (
            <Image source={{ uri: profileImage }} style={styles.profileImage} />
          ) : (
            <ProfilePlaceholder />
          )}
        </TouchableOpacity>
        
        <TextInput
          style={styles.nameInput}
          placeholder="Seu nome"
          value={userName}
          onChangeText={setUserName}
        />
      </View>
      
      {/* Contêiner de resumos de tarefas */}
      <View style={styles.summaryContainer}>
        <TouchableOpacity style={styles.summaryBox} onPress={() => setActiveScreen('todayTasks')}>
          <Text style={styles.summaryText}>Você tem 5 atividades para hoje</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.summaryBox} onPress={() => setActiveScreen('weekTasks')}>
          <Text style={styles.summaryText}>Você tem 32 atividades para esta semana</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.summaryBox} onPress={() => setActiveScreen('monthTasks')}>
          <Text style={styles.summaryText}>Você tem 32 atividades para este mês</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.summaryBox} onPress={() => setActiveScreen('upcomingBills')}>
          <Text style={styles.summaryText}>5 contas vencem no prazo de duas semanas</Text>
        </TouchableOpacity>
      </View>

      {/* Botões de navegação para as telas de atividades e contas */}
      <View style={styles.screenButtonContainer}>
        <TouchableOpacity
          style={styles.screenButton}
          onPress={() => setActiveScreen('tasks')}
        >
          <Text style={styles.screenButtonText}>Atividades</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.screenButton}
          onPress={() => setActiveScreen('bills')}
        >
          <Text style={styles.screenButtonText}>Contas</Text>
        </TouchableOpacity>
      </View>

      {/* Modal de confirmação de logout */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={isLogoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Sair</Text>
            <Text style={styles.modalText}>Tem certeza de que deseja sair?</Text>
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity style={styles.modalButton} onPress={handleLogout}>
                <Text style={styles.modalButtonText}>Sair</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.modalCancelButton]}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={[styles.modalButtonText, styles.modalCancelButtonText]}>Cancelar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  profileSection: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImageContainer: {
    marginBottom: 10,
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderWidth: 2,
    borderColor: '#ccc',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profilePlaceholder: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profilePlaceholderText: {
    fontSize: 90,
    color: '#a0a0a0',
  },
  nameInput: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#343a40',
    textAlign: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#ccc',
    padding: 5,
    width: '70%',
  },
  summaryContainer: {
    marginBottom: 20,
  },
  summaryBox: {
    backgroundColor: '#f1f8ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0e8f0',
  },
  summaryText: {
    fontSize: 16,
    color: '#4a4a4a',
    fontWeight: '500',
  },
  screenButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  screenButton: {
    flex: 1,
    padding: 15,
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    marginHorizontal: 5,
  },
  screenButtonText: {
    textAlign: 'center',
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  menuButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
    padding: 10,
  },
  menuButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 20,
    alignItems: 'center',
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  modalText: {
    fontSize: 16,
    marginBottom: 20,
    textAlign: 'center',
  },
  modalButtonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 8,
    marginHorizontal: 5,
    backgroundColor: '#FF3B30',
  },
  modalButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  modalCancelButton: {
    backgroundColor: '#E5E5E5',
  },
  modalCancelButtonText: {
    color: '#333',
  },
});

export default MainScreen;