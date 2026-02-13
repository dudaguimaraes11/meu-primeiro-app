import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { Image } from 'react-native'; 

export default function App() {
  return (
    <View style={styles.container}>
    <StatusBar style="auto" />

      <Image
      source={require('./assets/image.png')}
      style={styles.imagemPequena}
      resizeMode = "contain"
      />
    
    <Text style={styles.estiloTexto}>Join Us!</Text>

    <Text style={styles.textoPequeno}>Your Name:</Text>

      <TextInput style={styles.input} placeholder="Enter your full name" />
    <Text style={styles.textoPequeno}>Your Email:</Text>

      <TextInput style={styles.input} placeholder="Enter your email" />
      <Text style={styles.textoPequeno}>Password:</Text>

      <TextInput style={styles.input} placeholder="Enter your password" />

    {/* Linha divisora */}
    
      <View style={styles.dividerContainer}>
       <View style={styles.line} />
       <Text style={styles.dividerText}>or</Text>
       <View style={styles.line} />
      </View>

       {/* Botões de Redes Sociais */}

       <View style={styles.socialRow}>
      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='google' size={20} color= "#7c868a" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='facebook' size={20} color= "#00ADEF" />
      </TouchableOpacity>

      <TouchableOpacity style={styles.socialButton}>
        <FontAwesome name='instagram' size={20} color= "#00ADEF" />
      </TouchableOpacity>
      </View>

    {/* Botão de criar conta */}

      <TouchableOpacity style={styles.buttonMain}>
        <Text style={styles.buttonMainText}> Create an account </Text>
      </TouchableOpacity>
      </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-start', 
    backgroundColor: '#ffffff',
    paddingTop: 50,
  },

   imagemPequena: {
    marginTop: 20,
    width: 200,
    height:200,
  },

    estiloTexto: {
    color: 'Black',
    fontSize: 25,
    fontWeight: 'bold', 
  },

  textoPequeno: {
    color: 'Black',
    fontSize: 12,
    marginTop: 30,
    alignSelf: 'flex-start', 
    marginLeft: 45, 
  },

  input: { 
    height: 40,
    borderColor: '#b5d5ff',
    backgroundColor: '#eaf9ff',
    borderWidth: 2,
    width: '80%',
    marginTop: 10,
    paddingHorizontal: 10,
    borderRadius: 10,
  },

  // Estilo do Divisor
  dividerContainer: {
    flexDirection: 'row', 
    alignItems: 'center', 
    width: '80%', 
    marginVertical: 25, 
  }, 

 line: {
  height: 1, 
  flex: 1, 
  backgroundColor: '#176dbe',
 },

 dividerText: {
  marginHorizontal: 10, 
  color: 'gray', 
 },

 socialRow: {
  flexDirection: 'row', 
  justifyContent: 'center', 
  gap: 20,
  marginBottom: 30,
 },

 socialButton: {
  width: 50, 
  height: 50, 
  borderRadius: 12, 
  borderWidth: 1,
  borderColor: '#d0e8ff', 
  backgroundColor: '#f0faff',
  justifyContent: 'center', 
  alignItems: 'center',  
 },

 buttonMain: {
  backgroundColor: '#00ADEF', 
  width: '80%', 
  height: 55, 
  borderRadius: 30, 
  justifyContent: 'center', 
  alignItems: 'center',
  elevation: 4, 
  shadowColor: '#000', 
  shadowOffSet: { width: 0, height: 2},
  shadowOpacity: 0.2, 
  shadowRadius: 4,
 },

 buttonMainText: {
  color: '#fff', 
  fontSize: 16, 
  fontWeight: 'bold',
 },
});


