import React, { useState, useRef, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image, Alert, Linking } from 'react-native';
import { CameraView, CameraType, useCameraPermissions } from 'expo-camera';
import { usePlantStore } from '../context/PlantStore';
import * as FileSystem from 'expo-file-system';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';

export const CameraScreen = ({ navigation, route }: { navigation: any, route: any }) => {
  const { plantId } = route.params;
  const [facing, setFacing] = useState<CameraType>('back');
  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);
  const [photo, setPhoto] = useState<string | null>(null);
  
  const plants = usePlantStore(state => state.plants);
  const addTimelineEntry = usePlantStore(state => state.addTimelineEntry);
  
  const plant = plants.find(p => p.id === plantId);
  const lastPhoto = plant?.timeline.length ? plant.timeline[0].photoUri : null;

  useEffect(() => {
    if (permission && !permission.granted && permission.canAskAgain) {
       // Typically handled by the button, but good to know logic flow
    }
  }, [permission]);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={styles.message}>We need your permission to show the camera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.permissionButton}>
            <Text style={styles.text}>Grant Permission</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const takePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        if (photo) {
            setPhoto(photo.uri);
        }
      } catch (e) {
        console.error(e);
      }
    }
  };

  const savePhoto = async () => {
      if (!photo) return;
      
      try {
        // Ensure directory exists
        const plantDir = `${FileSystem.documentDirectory}plants/${plantId}/`;
        const dirInfo = await FileSystem.getInfoAsync(plantDir);
        if (!dirInfo.exists) {
            await FileSystem.makeDirectoryAsync(plantDir, { intermediates: true });
        }

        const fileName = `${Date.now()}.jpg`;
        const newPath = plantDir + fileName;

        await FileSystem.moveAsync({
            from: photo,
            to: newPath
        });

        addTimelineEntry(plantId, {
            date: Date.now(),
            photoUri: newPath,
            tag: 'Daily Record' // Default tag
        });

        navigation.goBack();

      } catch (error) {
          console.error("Error saving photo", error);
          Alert.alert("Error", "Could not save photo.");
      }
  };

  const retake = () => {
      setPhoto(null);
  };

  if (photo) {
      return (
          <View style={styles.container}>
              <Image source={{ uri: photo }} style={styles.preview} />
              <View style={styles.controls}>
                  <TouchableOpacity style={styles.button} onPress={retake}>
                      <Text style={styles.text}>Retake</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.button} onPress={savePhoto}>
                      <Text style={styles.text}>Use Photo</Text>
                  </TouchableOpacity>
              </View>
          </View>
      )
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} facing={facing} ref={cameraRef}>
        <View style={styles.buttonContainer}>
          {lastPhoto && (
              <Image 
                source={{ uri: lastPhoto }} 
                style={[styles.shadowGuide, { opacity: 0.2 }]} 
                pointerEvents="none"
              />
          )}
          
          <TouchableOpacity style={styles.captureButton} onPress={takePicture}>
             <View style={styles.captureInner} />
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  message: {
    textAlign: 'center',
    paddingBottom: 10,
    color: 'white'
  },
  permissionButton: {
      backgroundColor: '#2196F3',
      padding: 10,
      borderRadius: 5,
      alignSelf: 'center'
  },
  camera: {
    flex: 1,
  },
  buttonContainer: {
    flex: 1,
    backgroundColor: 'transparent',
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 40,
  },
  button: {
    flex: 1,
    alignSelf: 'flex-end',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
  },
  shadowGuide: {
      ...StyleSheet.absoluteFillObject,
      resizeMode: 'cover',
  },
  captureButton: {
      position: 'absolute',
      bottom: 40,
      width: 80,
      height: 80,
      borderRadius: 40,
      backgroundColor: 'rgba(255,255,255,0.3)',
      justifyContent: 'center',
      alignItems: 'center',
  },
  captureInner: {
      width: 60,
      height: 60,
      borderRadius: 30,
      backgroundColor: '#FFF',
  },
  preview: {
      flex: 1,
  },
  controls: {
      flexDirection: 'row',
      justifyContent: 'space-around',
      padding: 20,
      backgroundColor: 'black'
  }
});
