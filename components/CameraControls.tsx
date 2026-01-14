import React from 'react';
import { View, TouchableOpacity, StyleSheet, Text } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { Colors } from '../constants/Colors';

interface CameraControlsProps {
  onCapture: () => void;
  onFlip: () => void;
  onFlashToggle: () => void;
  onModeToggle: () => void;
  flashMode: 'off' | 'on' | 'auto';
  cameraType: 'front' | 'back';
  mode: 'photo' | 'video';
  isRecording: boolean;
  recordingTime?: number;
}

export const CameraControls: React.FC<CameraControlsProps> = ({
  onCapture,
  onFlip,
  onFlashToggle,
  onModeToggle,
  flashMode,
  cameraType,
  mode,
  isRecording,
  recordingTime,
}) => {
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      {/* Top Controls */}
      <View style={styles.topControls}>
        <TouchableOpacity
          style={styles.controlButton}
          onPress={onModeToggle}
          disabled={isRecording}
        >
          <MaterialIcons
            name={mode === 'photo' ? 'photo-camera' : 'videocam'}
            size={24}
            color={Colors.text}
          />
          <Text style={styles.controlLabel}>
            {mode === 'photo' ? 'Photo' : 'Video'}
          </Text>
        </TouchableOpacity>

        {mode === 'photo' && (
          <TouchableOpacity style={styles.controlButton} onPress={onFlashToggle}>
            <MaterialIcons
              name={
                flashMode === 'off'
                  ? 'flash-off'
                  : flashMode === 'on'
                  ? 'flash-on'
                  : 'flash-auto'
              }
              size={24}
              color={Colors.text}
            />
            <Text style={styles.controlLabel}>
              {flashMode === 'off' ? 'Off' : flashMode === 'on' ? 'On' : 'Auto'}
            </Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={styles.controlButton}
          onPress={onFlip}
          disabled={isRecording}
        >
          <MaterialIcons name="flip-camera-ios" size={24} color={Colors.text} />
          <Text style={styles.controlLabel}>
            {cameraType === 'back' ? 'Front' : 'Back'}
          </Text>
        </TouchableOpacity>
      </View>

      {/* Recording Timer */}
      {isRecording && recordingTime !== undefined && (
        <View style={styles.recordingIndicator}>
          <View style={styles.recordingDot} />
          <Text style={styles.recordingTime}>{formatTime(recordingTime)}</Text>
        </View>
      )}

      {/* Bottom Controls */}
      <View style={styles.bottomControls}>
        <View style={styles.spacer} />
        <TouchableOpacity
          style={[styles.captureButton, isRecording && styles.captureButtonRecording]}
          onPress={onCapture}
          activeOpacity={0.8}
        >
          {mode === 'video' && isRecording ? (
            <View style={styles.stopButton} />
          ) : (
            <View style={styles.captureButtonInner} />
          )}
        </TouchableOpacity>
        <View style={styles.spacer} />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 40,
    paddingHorizontal: 20,
  },
  topControls: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 30,
  },
  controlButton: {
    alignItems: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    backgroundColor: Colors.surface,
    opacity: 0.9,
    minWidth: 80,
  },
  controlLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  recordingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.recording,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    marginBottom: 20,
    alignSelf: 'center',
    gap: 8,
  },
  recordingDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: Colors.text,
  },
  recordingTime: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  spacer: {
    flex: 1,
  },
  captureButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.text,
    borderWidth: 4,
    borderColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  captureButtonRecording: {
    backgroundColor: Colors.recording,
    borderColor: Colors.recording,
  },
  captureButtonInner: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: Colors.primary,
  },
  stopButton: {
    width: 32,
    height: 32,
    borderRadius: 4,
    backgroundColor: Colors.text,
  },
});
