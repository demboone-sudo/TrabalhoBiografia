import React from 'react';
import { View, Text, StyleSheet, ScrollView, Button, Image } from 'react-native';

export default function TelaInicialScreen({ route, navigation }) {
  // Pegamos o email que você digitou no login
  const { userEmail } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {/* Componente de Imagem Adicionado */}
      <Image 
        source={require('./assets/perfil.png')} // Caminho da imagem que você colou na pasta assets
        style={styles.profileImage} 
      />

      <Text style={styles.welcome}>Bem-vinda, Dev!</Text>
      <Text style={styles.email}>{userEmail}</Text>

      <View style={styles.bioCard}>
        <Text style={styles.title}>Minha Biografia: Débora Maestrini</Text>
        
        <Text style={styles.text}>
          Tenho 45 anos e moro em Vila Velha. Minha trajetória é marcada por cuidado e criatividade: 
          trabalhei 13 anos como técnica de enfermagem e 14 anos como empreendedora na confeitaria gourmet.
        </Text>

        <Text style={styles.text}>
          Hoje, estou no 3º período de Análise e Desenvolvimento de Sistemas (ADS) na Estácio, 
          focada em transição de carreira para Tecnologia. Amo gatos (tenho o Sheldon Sky!) e 
          sou apaixonada por aprender "fazendo", como este app em React Native!
        </Text>
      </View>

      <Button title="Sair do App" color="red" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: 'center', backgroundColor: '#f5f5f5' },
  
  // Estilo da Imagem Adicionado
  profileImage: {
    width: 120, // Largura
    height: 120, // Altura
    borderRadius: 60, // Metade da largura/altura para ficar redonda
    borderWidth: 3,
    borderColor: '#007bff', // Cor da borda (azul)
    marginBottom: 15,
    marginTop: 10
  },

  welcome: { fontSize: 18, color: '#666' },
  email: { fontSize: 16, fontWeight: 'bold', color: '#007bff', marginBottom: 20 },
  bioCard: { 
    backgroundColor: '#fff', 
    padding: 20, 
    borderRadius: 15, 
    elevation: 3, // Sombra no Android
    marginBottom: 20,
    width: '100%'
  },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 15, color: '#333', textAlign: 'center' },
  text: { fontSize: 16, lineHeight: 24, marginBottom: 15, textAlign: 'justify', color: '#444' }
});