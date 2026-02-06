import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Image } from 'react-native'; 

export default function App() {
  return (
    <View style={styles.container}>

       <Image
      source={require('./assets/image.png')}
      style={styles.imagemPequena}
        resizeMode = "Contain" />
    <StatusBar style="auto" />
    <Text style={styles.estiloTexto}>Join Us!</Text>

    <Text style={styles.textoPequeno}>Your Name:</Text>

      <TextInput style={styles.input} placeholder="Enter your full name" />
    <Text style={styles.textoPequeno}>Your Email:</Text>

      <TextInput style={styles.input} placeholder="Enter your email" />
    <Text style={styles.textoPequeno}>Password:</Text>

      <TextInput style={styles.input} placeholder="Enter your password" />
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

    estiloTexto: {
    color: 'Black',
    fontSize: 25,
    fontWeight: 'bold', 
  },

  imagemPequena: {
    marginTop: 20,
    width: 200,
    height:200,
  },

  textoPequeno: {
    color: 'Black',
    fontSize: 12,
    marginTop: 30,
    marginLeft: -250,
  },

  input: {
    height: 40,
    borderColor: '#b5d5ff',
    backgroundColor: '#eaf9ff',
    borderWidth: 2,
    width: '80%',
    marginTop: 20,
    paddingHorizontal: 10,
    borderRadius: 10,
  },
 
});
