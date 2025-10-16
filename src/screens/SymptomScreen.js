import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  SafeAreaView,
  StatusBar,
} from 'react-native';

const symptomsList = [
  // Engine & Performance
  'Engine noise or knocking',
  'Car struggling to start',
  'Check engine light on',
  'Rough idling or stalling',
  'Loss of power when accelerating',
  'Excessive smoke from exhaust',
  'Engine overheating',
  'Vibration when driving',
  'Fuel consumption increased',
  'Car jerks while driving',

  // Transmission & Gearbox
  'Gear slipping or hard to change',
  'Car won’t go into gear',
  'Transmission fluid leak',
  'Clutch feels soft or hard',
  'Burning smell from gearbox area',

  // Electrical System
  'Battery draining quickly',
  'Lights dimming or flickering',
  'Starter not engaging',
  'Alternator problem',
  'Power windows not working',
  'Radio or infotainment malfunction',
  'Aircon not blowing cold air',

  // Brake System
  'Brake pedal feels spongy',
  'Brakes squealing or grinding',
  'Car pulls when braking',
  'Brake warning light on',
  'Brake fluid leak',

  // Suspension & Steering
  'Car leaning to one side',
  'Steering wheel vibration',
  'Noise when turning or going over bumps',
  'Loose or unresponsive steering',
  'Shock absorbers worn out',

  // Fluids & Leaks
  'Oil leak under the car',
  'Coolant leaking or low',
  'Transmission fluid leak',
  'Fuel smell inside or around car',

  // Exhaust System
  'Loud exhaust noise',
  'Rattling under car',
  'Strong fumes or smell from exhaust',

  // Tires & Wheels
  'Uneven tire wear',
  'Wheel alignment issue',
  'Tire pressure keeps dropping',

  // Other & General
  'Door locks not working',
  'Car alarm malfunctioning',
  'Wipers not working properly',
  'Headlights or taillights not working',
  'Strange smell inside car',
  'Dashboard lights not showing',
];

export default function SymptomScreen({ navigation }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);

  const toggleSymptom = symptom => {
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.symptomItem,
        selectedSymptoms.includes(item) && styles.selectedItem,
      ]}
      onPress={() => toggleSymptom(item)}
    >
      <Text
        style={[
          styles.symptomText,
          selectedSymptoms.includes(item) && styles.selectedText,
        ]}
      >
        {item}
      </Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#fefefe" />

      <View style={styles.container}>
        <Text style={styles.title}>Select the issues with your car:</Text>

        <FlatList
          data={symptomsList}
          renderItem={renderItem}
          keyExtractor={item => item}
          contentContainerStyle={styles.list}
        />

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>
            navigation.navigate('QuoteRequest', { selectedSymptoms })
          }
        >
          <Text style={styles.nextButtonText}>Next</Text>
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
  container: { flex: 1, padding: 20, paddingBottom: 100 },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 50, marginBottom: 20 },
  list: { paddingBottom: 20 },
  symptomItem: {
    padding: 15,
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    marginBottom: 10,
  },
  selectedItem: {
    backgroundColor: '#a28f22ff',
    borderColor: '#5f5102ff',
  },
  symptomText: { fontSize: 16 },
  selectedText: { color: '#fff', fontWeight: 'bold' },
  nextButton: {
    backgroundColor: '#b59a03ff',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 'auto',
  },
  nextButtonText: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});
