import React from 'react';
import { View, Text, StyleSheet, Image, Dimensions } from 'react-native';
import { TimelineEntry } from '../types';
import { format } from 'date-fns';

const { width, height } = Dimensions.get('window');

interface MagazineCardProps {
  entry: TimelineEntry;
}

export const MagazineCard: React.FC<MagazineCardProps> = ({ entry }) => {
  const dateStr = format(new Date(entry.date), 'MMMM dd, yyyy');
  const timeStr = format(new Date(entry.date), 'h:mm a');

  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <Image source={{ uri: entry.photoUri }} style={styles.image} resizeMode="cover" />
        {entry.tag && (
            <View style={styles.tagBadge}>
                <Text style={styles.tagText}>{entry.tag}</Text>
            </View>
        )}
      </View>
      
      <View style={styles.textContainer}>
        <Text style={styles.date}>{dateStr}</Text>
        <Text style={styles.time}>{timeStr}</Text>
        <View style={styles.separator} />
        <Text style={styles.note}>
          {entry.note || "No notes for this day. The plant was quietly growing."}
        </Text>
        {entry.weather && <Text style={styles.weather}>{entry.weather}</Text>}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: height, // Full screen height for paging feel
    width: width,
    backgroundColor: '#F9F9F9',
  },
  imageContainer: {
    height: '60%',
    width: '100%',
    backgroundColor: '#EEE',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  tagBadge: {
      position: 'absolute',
      top: 20,
      right: 20,
      backgroundColor: 'rgba(255, 255, 255, 0.9)',
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 4,
  },
  tagText: {
      fontSize: 10,
      fontWeight: 'bold',
      color: '#333',
      textTransform: 'uppercase',
      letterSpacing: 1,
  },
  textContainer: {
    height: '40%',
    padding: 32,
    justifyContent: 'center',
  },
  date: {
    fontFamily: 'System', // Serif
    fontSize: 32,
    color: '#333',
    marginBottom: 8,
    fontStyle: 'italic', // Fake serif feel if system font doesn't support
    fontWeight: '300',
  },
  time: {
    fontSize: 14,
    color: '#999',
    marginBottom: 24,
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  separator: {
    width: 40,
    height: 1,
    backgroundColor: '#333',
    marginBottom: 24,
  },
  note: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
    fontWeight: '300',
  },
  weather: {
    marginTop: 16,
    fontSize: 24,
  }
});
