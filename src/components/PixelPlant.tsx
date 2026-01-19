import React, { useEffect } from 'react';
import { View, StyleSheet } from 'react-native';
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  Easing,
  cancelAnimation
} from 'react-native-reanimated';
import { PlantType, PlantStatus } from '../types';
import { LeafPlantIcon, FlowerPlantIcon, SucculentPlantIcon } from '../assets/icons';

interface PixelPlantProps {
  type: PlantType;
  status: PlantStatus;
  size?: number;
}

export const PixelPlant: React.FC<PixelPlantProps> = ({ type, status, size = 200 }) => {
  const translateY = useSharedValue(0);
  const opacity = useSharedValue(1);
  const saturation = useSharedValue(1); // We'll simulate saturation with opacity or color overlays since SVG filters are complex in RN

  useEffect(() => {
    // Reset animations
    cancelAnimation(translateY);
    translateY.value = 0;

    if (status === 'Happy') {
      // Floating animation for Happy state
      translateY.value = withRepeat(
        withSequence(
          withTiming(-10, { duration: 1500, easing: Easing.inOut(Easing.quad) }),
          withTiming(0, { duration: 1500, easing: Easing.inOut(Easing.quad) })
        ),
        -1,
        true
      );
      opacity.value = withTiming(1);
    } else if (status === 'Quiet') {
      // Static, lower opacity/saturation
      opacity.value = withTiming(0.8);
    } else if (status === 'Thirsty') {
      // Grayscale/Darker simulation
      opacity.value = withTiming(0.5);
    }
  }, [status, translateY, opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
    opacity: opacity.value,
  }));

  const renderPlantIcon = () => {
    const color = status === 'Thirsty' ? '#9E9E9E' : undefined; // Gray for Thirsty
    
    switch (type) {
      case 'Leaf':
        return <LeafPlantIcon size={size} color={color || "#4CAF50"} />;
      case 'Flower':
        return <FlowerPlantIcon size={size} color={color || "#E91E63"} />;
      case 'Succulent':
        return <SucculentPlantIcon size={size} color={color || "#8BC34A"} />;
      default:
        return <LeafPlantIcon size={size} color={color} />;
    }
  };

  return (
    <View style={styles.container}>
      <Animated.View style={[styles.plantContainer, animatedStyle]}>
        {renderPlantIcon()}
      </Animated.View>
      {status === 'Thirsty' && (
        <View style={styles.statusIndicator}>
          {/* Could add a specific "Thirsty" indicator here if needed */}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  plantContainer: {
    // Basic pixel art style container
  },
  statusIndicator: {
    marginTop: 10,
  }
});
