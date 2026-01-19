import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView } from 'react-native';
import { usePlantStore } from '../context/PlantStore';
import { PlantType } from '../types';
import { LeafPlantIcon, FlowerPlantIcon, SucculentPlantIcon } from '../assets/icons';

export const AddPlantScreen = ({ navigation }: { navigation: any }) => {
  const [nickname, setNickname] = useState('');
  const [type, setType] = useState<PlantType>('Leaf');
  const addPlant = usePlantStore((state) => state.addPlant);

  const handleCreate = () => {
    if (!nickname.trim()) return;
    addPlant(nickname, type);
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>New Plant</Text>
        
        <Text style={styles.label}>Name your plant</Text>
        <TextInput
          style={styles.input}
          value={nickname}
          onChangeText={setNickname}
          placeholder="e.g. Monstera"
          placeholderTextColor="#AAA"
          autoFocus
        />

        <Text style={styles.label}>Choose Type</Text>
        <View style={styles.typeContainer}>
          {(['Leaf', 'Flower', 'Succulent'] as PlantType[]).map((t) => (
            <TouchableOpacity 
              key={t} 
              style={[styles.typeOption, type === t && styles.selectedType]}
              onPress={() => setType(t)}
            >
              <View style={styles.iconPreview}>
                 {t === 'Leaf' && <LeafPlantIcon size={40} />}
                 {t === 'Flower' && <FlowerPlantIcon size={40} />}
                 {t === 'Succulent' && <SucculentPlantIcon size={40} />}
              </View>
              <Text style={[styles.typeText, type === t && styles.selectedTypeText]}>{t}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity 
          style={[styles.createButton, !nickname.trim() && styles.disabledButton]} 
          onPress={handleCreate}
          disabled={!nickname.trim()}
        >
          <Text style={styles.createButtonText}>Plant Bit</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  content: {
    padding: 32,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 40,
    fontFamily: 'System', // Serif
  },
  label: {
    fontSize: 14,
    color: '#888',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  input: {
    fontSize: 32,
    borderBottomWidth: 1,
    borderBottomColor: '#DDD',
    paddingBottom: 8,
    marginBottom: 40,
    color: '#333',
  },
  typeContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 60,
  },
  typeOption: {
    alignItems: 'center',
    padding: 16,
    borderWidth: 1,
    borderColor: '#EEE',
    borderRadius: 12,
    width: '30%',
    backgroundColor: '#FFF',
  },
  selectedType: {
    borderColor: '#333',
    backgroundColor: '#F0F0F0',
  },
  iconPreview: {
    marginBottom: 8,
  },
  typeText: {
    fontSize: 12,
    color: '#666',
  },
  selectedTypeText: {
    color: '#000',
    fontWeight: 'bold',
  },
  createButton: {
    backgroundColor: '#333',
    padding: 20,
    borderRadius: 50,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#CCC',
  },
  createButtonText: {
    color: '#FFF',
    fontSize: 16,
    fontWeight: '600',
  }
});
