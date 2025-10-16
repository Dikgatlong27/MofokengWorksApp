import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from 'react-native';
import LottieView from 'lottie-react-native';

export default function ConfirmationScreen({ navigation }) {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#e8e8e8' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#e8e8e8" />
      <View style={styles.container}>
        {/* Success Animation */}
        <LottieView
          source={require('../../assets/animations/check-mark.json')}
          autoPlay
          loop={false}
          style={styles.animation}
        />

        <Text style={styles.title}>Quote Request Submitted!</Text>
        <Text style={styles.subtitle}>
          Thank you for submitting your car diagnostic request. Our team at
          Mofokeng Works will contact you shortly.
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Home')}
        >
          <Text style={styles.buttonText}>Back to Home</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  animation: {
    width: 150,
    height: 150,
    marginBottom: 20,
  },
  title: { fontSize: 24, fontWeight: 'bold', marginTop: 10, color: '#333' },
  subtitle: { fontSize: 16, textAlign: 'center', marginTop: 10, color: '#555' },

  button: {
    marginTop: 40,
    backgroundColor: '#b59a03ff',
    padding: 15,
    borderRadius: 12,
    width: '80%',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 4,
  },
  buttonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
