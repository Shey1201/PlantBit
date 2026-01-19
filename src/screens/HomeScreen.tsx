import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Dimensions, 
  TouchableOpacity, 
  SafeAreaView,
  StatusBar as RNStatusBar
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { usePlantStore } from '../context/PlantStore';
import { PixelPlant } from '../components/PixelPlant';
import { useDigitalTwin } from '../hooks/useDigitalTwin';
import { Plant } from '../types';
import { WaterIcon, CameraIcon, PlusIcon, BookIcon } from '../assets/icons';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withSpring 
} from 'react-native-reanimated';
import Carousel from 'react-native-reanimated-carousel';

const { width, height } = Dimensions.get('window');

const PlantCard = ({ plant, navigation }: { plant: any, navigation: any }) => {
  const status = useDigitalTwin(plant.lastInteraction);
  const waterPlant = usePlantStore((state) => state.waterPlant);

  const handleWater = () => {
    waterPlant(plant.id);
    // Add haptic or sound feedback here
  };

  const handleCamera = () => {
     navigation.navigate('Camera', { plantId: plant.id });
  };
  
  const handleDiary = () => {
    navigation.navigate('Diary', { plantId: plant.id });
  }

  return (
    <View style={styles.cardContainer}>
      <Text style={styles.plantName}>{plant.nickname}</Text>
      <Text style={styles.plantStatus}>{status} • Level {Math.floor(plant.timeline.length / 5) + 1}</Text>
      
      <View style={styles.plantDisplay}>
        <PixelPlant type={plant.type} status={status} size={280} />
      </View>

      <View style={styles.controls}>
         <TouchableOpacity style={styles.iconButton} onPress={handleWater}>
            <WaterIcon size={32} color="#2196F3" />
         </TouchableOpacity>
         
         <TouchableOpacity style={[styles.iconButton, styles.cameraButton]} onPress={handleCamera}>
            <CameraIcon size={40} color="#333" />
         </TouchableOpacity>

         <TouchableOpacity style={styles.iconButton} onPress={handleDiary}>
             <BookIcon size={32} color="#795548" />
         </TouchableOpacity>
      </View>
    </View>
  );
};

export const HomeScreen = ({ navigation }: { navigation: any }) => {
  const { plants, addPlant } = usePlantStore();
  
  // Initialize with a default plant if empty (for demo purposes)
  useEffect(() => {
    if (plants.length === 0) {
      addPlant('My First Plant', 'Leaf');
    }
  }, [plants.length]);

  const handleAddPlant = () => {
    navigation.navigate('AddPlant');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="dark" backgroundColor="#F9F9F9" />
      
      {plants.length > 0 ? (
        <Carousel
          loop={false}
          width={width}
          height={height * 0.8}
          autoPlay={false}
          data={plants}
          scrollAnimationDuration={1000}
          onSnapToItem={(index) => console.log('current index:', index)}
          renderItem={({ item }) => (
            <PlantCard plant={item} navigation={navigation} />
          )}
        />
      ) : (
        <View style={styles.emptyState}>
           <Text>Loading...</Text>
        </View>
      )}

      <TouchableOpacity style={styles.addButton} onPress={handleAddPlant}>
        <PlusIcon size={24} color="#333" />
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9F9F9',
  },
  cardContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  plantName: {
    fontSize: 32,
    fontFamily: 'System', // Should be Serif in real app, system for now
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333',
  },
  plantStatus: {
    fontSize: 14,
    color: '#888',
    marginBottom: 40,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  plantDisplay: {
    height: 350,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 40,
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '80%',
  },
  iconButton: {
    padding: 16,
    borderRadius: 50,
    backgroundColor: '#FFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cameraButton: {
    padding: 24,
    transform: [{ scale: 1.1 }],
  },
  addButton: {
    position: 'absolute',
    top: 60,
    right: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  settingsButton: {
    position: 'absolute',
    top: 60,
    left: 20,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 10,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
