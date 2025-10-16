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

const servicesList = [
  'Book for Service',
  'Diagnostic Report',
  'Gearbox Service',
  'Gearbox Programming',
  'All Key Lost (AKL)',
  'ECU Clone',
  'Spare Key',
  'Locked Key Inside Car',
  'Key Cutting',
];

export default function ServicesScreen({ navigation }) {
  const [selectedServices, setSelectedServices] = useState([]);

  const toggleService = service => {
    if (selectedServices.includes(service)) {
      setSelectedServices(selectedServices.filter(s => s !== service));
    } else {
      setSelectedServices([...selectedServices, service]);
    }
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.item,
        selectedServices.includes(item) && styles.selectedItem,
      ]}
      onPress={() => toggleService(item)}
    >
      <Text
        style={[
          styles.itemText,
          selectedServices.includes(item) && styles.selectedText,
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
        <Text style={styles.title}>Select the services you need:</Text>

        <FlatList
          data={servicesList}
          renderItem={renderItem}
          keyExtractor={item => item}
          contentContainerStyle={styles.list}
        />

        <TouchableOpacity
          style={styles.nextButton}
          onPress={() =>
            navigation.navigate('QuoteRequest', { selectedServices })
          }
        >
          <Text style={styles.nextButtonText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeContainer: { flex: 1, backgroundColor: '#fefefe' },
  container: { flex: 1, padding: 20, paddingBottom: 100 },
  title: { fontSize: 20, fontWeight: 'bold', marginTop: 50, marginBottom: 20 },
  list: { paddingBottom: 20 },
  item: {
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
  itemText: { fontSize: 16 },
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
