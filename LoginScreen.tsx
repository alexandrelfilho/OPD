import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, TextInput, Alert } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons';
import { initializeAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword, getReactNativePersistence } from 'firebase/auth'; // Mudança aqui: usando initializeAuth e getReactNativePersistence
import ReactNativeAsyncStorage from '@react-native-async-storage/async-storage'; // Importando o AsyncStorage

// Apenas para web e para garantir que a sessão de autenticação do Expo funcione corretamente
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import { initializeApp, getApps, getApp } from 'firebase/app';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
WebBrowser.maybeCompleteAuthSession();

// Certifique-se de que o firebaseConfig está correto e importado
import firebaseConfig from './firebaseConfig';

// A correção: Verifique se o app já existe antes de inicializar
if (!getApps().length) {
  initializeApp(firebaseConfig);
}

// Inicializa a autenticação com persistência
const auth = initializeAuth(getApp(), {
  persistence: getReactNativePersistence(ReactNativeAsyncStorage),
});

const logo = require('./assets/opdlogo.png');

interface LoginScreenProps {
  setActiveScreen: (screen: 'main') => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ setActiveScreen }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSigningUp, setIsSigningUp] = useState(false); // Novo estado para alternar entre login e criar conta

  // Use a nova API do Expo para autenticação com Google
  const [request, response, promptAsync] = Google.useAuthRequest({
    androidClientId: '1028734017188-jairtgs6c0sic29m5k17bc9hc2hea0m9.apps.googleusercontent.com',
    webClientId: '1028734017188-jairtgs6c0sic29m5k17bc9hc2hea0m9.apps.googleusercontent.com',
  });

  // Este useEffect lida com a resposta do login do Google
  useEffect(() => {
    if (response?.type === 'success') {
      const { id_token } = response.authentication;
      const credential = GoogleAuthProvider.credential(id_token);

      signInWithCredential(auth, credential)
        .then(() => {
          setActiveScreen('main');
        })
        .catch((error: any) => {
          console.error(error);
          Alert.alert('Erro no Login', error.message);
        });
    }
  }, [response]);

  // Função para lidar com a criação de conta
  const handleEmailSignUp = () => {
    createUserWithEmailAndPassword(auth, email, password)
      .then(() => {
        Alert.alert('Sucesso!', 'Conta criada com sucesso!');
        setActiveScreen('main');
      })
      .catch((error) => {
        let errorMessage = "Erro ao criar conta. Tente novamente.";
        if (error.code === 'auth/email-already-in-use') {
          errorMessage = 'Este e-mail já está em uso.';
        } else if (error.code === 'auth/invalid-email') {
          errorMessage = 'Formato de e-mail inválido.';
        } else if (error.code === 'auth/weak-password') {
          errorMessage = 'A senha deve ter pelo menos 6 caracteres.';
        }
        Alert.alert('Erro', errorMessage);
        console.error(error);
      });
  };

  // Função para lidar com o login de e-mail e senha
  const handleEmailLogin = () => {
    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        Alert.alert('Sucesso!', 'Login com e-mail e senha realizado!');
        setActiveScreen('main');
      })
      .catch((error) => {
        let errorMessage = "Erro ao fazer login. Verifique seu e-mail e senha.";
        if (error.code === 'auth/wrong-password' || error.code === 'auth/user-not-found') {
          errorMessage = 'E-mail ou senha incorretos.';
        }
        Alert.alert('Erro', errorMessage);
        console.error(error);
      });
  };

  return (
    <View style={styles.container}>
      <Image source={logo} style={styles.logo} />
      <Text style={styles.title}>{isSigningUp ? 'Criar Conta' : 'Login'}</Text>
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
      
      {/* Botão principal que alterna entre login e criar conta */}
      <TouchableOpacity
        style={styles.loginButton}
        onPress={isSigningUp ? handleEmailSignUp : handleEmailLogin}
      >
        <Text style={styles.loginButtonText}>{isSigningUp ? 'Criar Conta' : 'Entrar'}</Text>
      </TouchableOpacity>

      {/* Botão para alternar a funcionalidade */}
      <TouchableOpacity onPress={() => setIsSigningUp(!isSigningUp)}>
        <Text style={styles.toggleText}>
          {isSigningUp ? 'Já tem uma conta? Faça login' : 'Não tem uma conta? Crie uma'}
        </Text>
      </TouchableOpacity>
      
      {/* Botão do Google, desabilitado para o momento */}
      <TouchableOpacity 
        style={styles.googleButton} 
        onPress={() => Alert.alert("Aviso", "O login com Google está temporariamente desabilitado para focar no desenvolvimento com e-mail e senha.")}
        disabled={true}
      >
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
    justifyContent: 'flex-start',
    paddingTop: 50,
    paddingHorizontal: 20,
  },
  logo: {
    width: 250,
    height: 250,
    marginBottom: 5,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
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
    backgroundColor: '#007AFF',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 5,
  },
  loginButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  toggleText: {
    marginTop: 10,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  googleButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    backgroundColor: '#DB4437',
    paddingVertical: 15,
    borderRadius: 10,
    marginTop: 5,
    opacity: 0.5, // Desabilitar visualmente o botão do Google
  },
  googleButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
});

export default LoginScreen;
