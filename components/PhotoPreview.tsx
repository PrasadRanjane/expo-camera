import React from 'react';
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  Dimensions,
} from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

const { width, height } = Dimensions.get('window');

interface PhotoPreviewProps {
  uri: string;
  type: 'photo' | 'video';
  onRetake: () => void;
  onSave?: () => void;
}

export const PhotoPreview: React.FC<PhotoPreviewProps> = ({
  uri,
  type,
  onRetake,
  onSave,
}) => {
  return (
    <View style={styles.container}>
      {type === 'photo' ? (
        <Image source={{ uri }} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={styles.videoContainer}>
          <MaterialIcons name="videocam" size={64} color={Colors.text} />
          <Text style={styles.videoText}>Video Recorded</Text>
          <Text style={styles.videoSubtext}>{uri}</Text>
        </View>
      )}

      <View style={styles.controls}>
        <TouchableOpacity style={styles.button} onPress={onRetake}>
          <MaterialIcons name="refresh" size={24} color={Colors.text} />
          <Text style={styles.buttonText}>Retake</Text>
        </TouchableOpacity>

        {onSave && (
          <TouchableOpacity style={[styles.button, styles.saveButton]} onPress={onSave}>
            <MaterialIcons name="check" size={24} color={Colors.text} />
            <Text style={styles.buttonText}>Save</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  image: {
    width: width,
    height: height,
  },
  videoContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  videoText: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  videoSubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 8,
  },
  controls: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    paddingBottom: 40,
    paddingHorizontal: 20,
    gap: 16,
  },
  button: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.surface,
    paddingVertical: 16,
    borderRadius: 12,
    gap: 8,
  },
  saveButton: {
    backgroundColor: Colors.primary,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
});
