import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';

// O caminho foi corrigido para refletir que 'LoginScreen.tsx' e a pasta 'assets' estão no mesmo nível.
const logo = require('./assets/opdlogo.png');

// Define as props para o componente LoginScreen
interface LoginScreenProps {
  // Uma função para mudar a tela ativa para 'main' após o login
  setActiveScreen: (screen: 'main') => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ setActiveScreen }) => {
  // Estados para gerenciar o e-mail e a senha
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <View style={styles.container}>
      {/* Imagem do logo */}
      <Image source={logo} style={styles.logo} />

      <Text style={styles.title}>Login</Text>

      {/* Inputs para email e senha */}
      <TextInput
        style={styles.input}
        placeholder="E-mail"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      {/* Ação de login, por enquanto apenas um botão para ir para a próxima tela */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={() => setActiveScreen('main')}
      >
        <Text style={styles.loginButtonText}>Entrar</Text>
      </TouchableOpacity>
      
      {/* Botão para logar com o Google */}
      <TouchableOpacity style={styles.googleButton}>
        <FontAwesome5 name="google" size={20} color="white" />
        <Text style={styles.googleButtonText}>Entrar com o Google</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    // Alinha os itens na parte superior do contêiner para que não fiquem centralizados
    justifyContent: 'flex-start',
    // Adiciona um espaçamento superior para que o conteúdo não fique colado no topo
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  logo: {
    width: 250,
    height: 250,
    // Reduz a margem para deixar o logo mais próximo do topo e do título
    marginBottom: 5,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    // Reduz a margem para deixar o título mais próximo dos inputs
    marginBottom: 5,
  },
  input: {
    width: '100%',
    height: 50,
    backgroundColor: '#f1f1f1',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginBottom: 10,
    fontSize: 16,
  },
  loginButton: {
    width: '100%',
    backgroundColor: '#007AFF', // Cor de exemplo
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 5, // Reduzido para mover os elementos para cima
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#DB4437', // Cor do Google
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 5, // Reduzido para mover os elementos para cima
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default LoginScreen;
