import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#fefefe" />

      <View style={styles.container}>
        <Image source={require('../../assets/logo.png')} style={styles.logo} />

        <Text style={styles.title}>
          Mofokeng Works – Diagnostics & Key Services
        </Text>

        <Text style={styles.subtitle}>
          Diagnose your car and get a quote quickly!
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Symptoms')}
        >
          <Text style={styles.buttonText}>Start Car Diagnostic</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.button,
            { backgroundColor: '#c3a707ff', marginTop: 15 },
          ]}
          onPress={() => navigation.navigate('Services')}
        >
          <Text style={styles.buttonText}>Select Services</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: {
    flex: 1,
    backgroundColor: '#fefefe',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 20,
    resizeMode: 'contain',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555',
    marginBottom: 30,
    textAlign: 'center',
  },
  button: {
    backgroundColor: '#e1c951ff',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
