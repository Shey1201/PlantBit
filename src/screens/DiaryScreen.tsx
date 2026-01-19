import React, { useMemo } from 'react';
import { View, Text, StyleSheet, Dimensions, TouchableOpacity } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import { usePlantStore } from '../context/PlantStore';
import { MagazineCard } from '../components/MagazineCard';
import { Plant } from '../types';

const { width } = Dimensions.get('window');

export const DiaryScreen = ({ route, navigation }: { route: any, navigation: any }) => {
  const { plantId } = route.params;
  const plants = usePlantStore(state => state.plants);
  const plant = plants.find(p => p.id === plantId);

  const timeline = useMemo(() => {
      if (!plant) return [];
      // Sort by date descending
      return [...plant.timeline].sort((a, b) => b.date - a.date);
  }, [plant]);

  if (!plant) {
      return (
          <View style={styles.center}>
              <Text>Plant not found.</Text>
          </View>
      )
  }

  if (timeline.length === 0) {
      return (
          <View style={styles.center}>
              <Text style={styles.emptyText}>No memories yet.</Text>
              <Text style={styles.subText}>Take a photo to start your chronicle.</Text>
              <TouchableOpacity style={styles.button} onPress={() => navigation.goBack()}>
                  <Text style={styles.buttonText}>Go Back</Text>
              </TouchableOpacity>
          </View>
      )
  }

  return (
    <View style={styles.container}>
      <FlashList<TimelineEntry>
        data={timeline}
        renderItem={({ item }: { item: TimelineEntry }) => <MagazineCard entry={item} />}
        estimatedItemSize={Dimensions.get('window').height}
        pagingEnabled
        showsVerticalScrollIndicator={false}
      />
      
      {/* Overlay Header */}
      <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()} style={styles.closeButton}>
              <Text style={styles.closeText}>Close</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{plant.nickname}'s Chronicle</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F9F9F9',
  },
  emptyText: {
      fontSize: 24,
      fontFamily: 'System',
      color: '#333',
      marginBottom: 16,
  },
  subText: {
      fontSize: 16,
      color: '#888',
      marginBottom: 32,
  },
  button: {
      paddingHorizontal: 24,
      paddingVertical: 12,
      backgroundColor: '#333',
      borderRadius: 24,
  },
  buttonText: {
      color: '#FFF',
      fontWeight: '600',
  },
  header: {
      position: 'absolute',
      top: 50,
      left: 0,
      right: 0,
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 20,
      zIndex: 10,
  },
  closeButton: {
      padding: 8,
      backgroundColor: 'rgba(255,255,255,0.8)',
      borderRadius: 20,
      marginRight: 16,
  },
  closeText: {
      fontSize: 12,
      fontWeight: 'bold',
      color: '#333',
  },
  headerTitle: {
      fontSize: 14,
      fontWeight: '600',
      color: '#333',
      backgroundColor: 'rgba(255,255,255,0.8)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 12,
      overflow: 'hidden',
  }
});
