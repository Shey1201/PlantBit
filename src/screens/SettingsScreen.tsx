import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { usePlantStore } from '../context/PlantStore';

export const SettingsScreen = ({ navigation }: { navigation: any }) => {
  const clearAllData = usePlantStore(state => state.clearAllData);

  const handleClearData = () => {
    Alert.alert(
      "Clear All Data",
      "Are you sure you want to delete all plants and photos? This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete", 
          style: "destructive", 
          onPress: () => {
            clearAllData();
            Alert.alert("Success", "All data has been cleared.");
            navigation.navigate('Home');
          } 
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 40 }} /> 
      </View>

      <View style={styles.content}>
        <View style={styles.section}>
            <Text style={styles.sectionTitle}>Data Management</Text>
            <TouchableOpacity style={styles.dangerButton} onPress={handleClearData}>
                <Text style={styles.dangerText}>Clear All Local Data</Text>
            </TouchableOpacity>
            <Text style={styles.hint}>
                This will remove all plants and photos from your device.
            </Text>
        </View>

        <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.text}>PlantBit v1.0.0</Text>
            <Text style={styles.text}>A digital mirror for your plants.</Text>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 20,
      borderBottomWidth: 1,
      borderBottomColor: '#EEE',
  },
  backText: {
      fontSize: 16,
      color: '#333',
  },
  title: {
      fontSize: 18,
      fontWeight: '600',
  },
  content: {
      padding: 20,
  },
  section: {
      marginBottom: 40,
  },
  sectionTitle: {
      fontSize: 14,
      color: '#888',
      textTransform: 'uppercase',
      marginBottom: 16,
      letterSpacing: 1,
  },
  dangerButton: {
      backgroundColor: '#FFF',
      padding: 16,
      borderRadius: 12,
      borderWidth: 1,
      borderColor: '#FF3B30',
      alignItems: 'center',
      marginBottom: 8,
  },
  dangerText: {
      color: '#FF3B30',
      fontWeight: '600',
  },
  hint: {
      fontSize: 12,
      color: '#999',
      textAlign: 'center',
  },
  text: {
      fontSize: 16,
      color: '#333',
      marginBottom: 8,
  }
});
