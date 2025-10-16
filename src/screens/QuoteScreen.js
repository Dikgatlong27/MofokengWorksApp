import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  ScrollView,
  Platform,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
  FlatList,
  Linking,
  SafeAreaView,
  StatusBar,
} from 'react-native';

export default function QuoteScreen({ route, navigation }) {
  const { selectedSymptoms = [], selectedServices = [] } = route.params;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [carModel, setCarModel] = useState('');

  const submitQuoteRequest = () => {
    if (!name || !phone || !carModel) {
      Alert.alert('Error', 'Please fill in all your details.');
      return;
    }

    // WhatsApp message construction
    const message = `
*Diagnostic Quote Request*

Name: ${name}
Phone: ${phone}
Car Model: ${carModel}

Symptoms:
- ${selectedSymptoms.join('\n- ')}

Services:
- ${selectedServices.join('\n- ')}
`;

    // Client or group number
    const whatsappNumber = '27723681441';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    // Navigate to Confirmation first
    navigation.navigate('Confirmation', {
      name,
      phone,
      carModel,
      selectedSymptoms,
      selectedServices,
    });

    // Delay to allow navigation, then open WhatsApp
    setTimeout(() => {
      Linking.openURL(whatsappUrl).catch(err => {
        Alert.alert('Error', 'Could not open WhatsApp. Please check your app.');
        console.log(err);
      });
    }, 600);
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#fefefe' }}>
      <StatusBar barStyle="dark-content" backgroundColor="#fefefe" />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 100 : 0}
      >
        <ScrollView contentContainerStyle={styles.container}>
          <Text style={styles.title}>Your Selected Symptoms:</Text>
          <FlatList
            data={selectedSymptoms}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <Text style={styles.symptomItem}>• {item}</Text>
            )}
            contentContainerStyle={{ marginBottom: 20 }}
          />

          <Text style={styles.title}>Your Selected Services:</Text>
          <FlatList
            data={selectedServices}
            keyExtractor={item => item}
            renderItem={({ item }) => (
              <Text style={styles.symptomItem}>• {item}</Text>
            )}
            contentContainerStyle={{ marginBottom: 20 }}
          />

          <Text style={styles.label}>Your Name</Text>
          <TextInput
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholder="Enter your name"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            value={phone}
            onChangeText={setPhone}
            placeholder="Enter your phone number"
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Car Model</Text>
          <TextInput
            style={styles.input}
            value={carModel}
            onChangeText={setCarModel}
            placeholder="e.g., Toyota Corolla"
          />

          <TouchableOpacity
            style={styles.submitButton}
            onPress={submitQuoteRequest}
          >
            <Text style={styles.submitButtonText}>Send via WhatsApp</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, paddingBottom: 100 },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 30, marginBottom: 10 },
  symptomItem: { fontSize: 16, marginBottom: 5 },
  label: { fontSize: 16, marginTop: 15 },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 10,
    marginTop: 5,
  },
  submitButton: {
    backgroundColor: '#25D366',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 25,
  },
  submitButtonText: { color: '#fff', fontSize: 16, fontWeight: 'bold' },
});
