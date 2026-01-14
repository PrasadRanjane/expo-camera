import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StyleSheet,
  Alert,
  StatusBar,
  Platform,
  Linking,
  Text,
  TouchableOpacity,
} from 'react-native';
import { CameraView, useCameraPermissions, CameraType, FlashMode } from 'expo-camera';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { CameraControls } from './components/CameraControls';
import { PhotoPreview } from './components/PhotoPreview';
import { Colors } from './constants/Colors';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [cameraType, setCameraType] = useState<CameraType>('back');
  const [flashMode, setFlashMode] = useState<FlashMode>('off');
  const [mode, setMode] = useState<'photo' | 'video'>('photo');
  const [capturedPhoto, setCapturedPhoto] = useState<string | null>(null);
  const [capturedMediaType, setCapturedMediaType] = useState<'photo' | 'video'>('photo');
  const [isRecording, setIsRecording] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const cameraRef = useRef<CameraView>(null);
  const recordingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const recordingPromiseRef = useRef<Promise<{ uri: string }> | null>(null);

  useEffect(() => {
    if (permission === null) {
      requestPermission();
    }
  }, [permission, requestPermission]);

  useEffect(() => {
    if (isRecording) {
      recordingIntervalRef.current = setInterval(() => {
        setRecordingTime((prev) => prev + 1);
      }, 1000);
    } else {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
        recordingIntervalRef.current = null;
      }
      setRecordingTime(0);
    }

    return () => {
      if (recordingIntervalRef.current) {
        clearInterval(recordingIntervalRef.current);
      }
    };
  }, [isRecording]);

  const handleRequestPermission = async () => {
    const result = await requestPermission();
    if (!result.granted) {
      Alert.alert(
        'Permission Required',
        'Camera and microphone permissions are required to use this app.',
        [
          { text: 'Cancel', style: 'cancel' },
          {
            text: 'Open Settings',
            onPress: () => {
              if (Platform.OS === 'ios') {
                Linking.openURL('app-settings:');
              } else {
                Linking.openSettings();
              }
            },
          },
        ]
      );
    }
  };

  const handleCapture = async () => {
    if (!cameraRef.current) return;

    if (mode === 'photo') {
      try {
        const photo = await cameraRef.current.takePictureAsync({
          quality: 0.8,
          base64: false,
        });
        if (photo) {
          setCapturedPhoto(photo.uri);
          setCapturedMediaType('photo');
        }
      } catch (error) {
        Alert.alert('Error', 'Failed to take photo. Please try again.');
        console.error('Photo capture error:', error);
      }
    } else {
      // Video mode
      if (!isRecording) {
        try {
          setIsRecording(true);
          // Start recording and store the promise
          recordingPromiseRef.current = cameraRef.current.recordAsync({
            quality: '720p',
            maxDuration: 60,
          });
        } catch (error) {
          setIsRecording(false);
          Alert.alert('Error', 'Failed to start recording. Please try again.');
          console.error('Video recording error:', error);
        }
      } else {
        // Stop recording
        try {
          cameraRef.current.stopRecording();
          setIsRecording(false);
          
          // Wait for the recording promise to resolve
          if (recordingPromiseRef.current) {
            const video = await recordingPromiseRef.current;
            if (video && video.uri) {
              setCapturedPhoto(video.uri);
              setCapturedMediaType('video');
            }
            recordingPromiseRef.current = null;
          }
        } catch (error) {
          setIsRecording(false);
          Alert.alert('Error', 'Failed to stop recording.');
          console.error('Stop recording error:', error);
          recordingPromiseRef.current = null;
        }
      }
    }
  };

  const handleFlip = () => {
    setCameraType((current) => (current === 'back' ? 'front' : 'back'));
  };

  const handleFlashToggle = () => {
    setFlashMode((current) => {
      if (current === 'off') return 'on';
      if (current === 'on') return 'auto';
      return 'off';
    });
  };

  const handleModeToggle = () => {
    if (!isRecording) {
      setMode((current) => (current === 'photo' ? 'video' : 'photo'));
    }
  };

  const handleRetake = () => {
    setCapturedPhoto(null);
    setCapturedMediaType('photo');
    setIsRecording(false);
    setRecordingTime(0);
  };

  const handleSave = () => {
    Alert.alert('Saved', 'Photo saved successfully!');
    handleRetake();
  };

  if (permission === null) {
    return (
      <View style={styles.loadingContainer}>
        <MaterialIcons name="camera-alt" size={64} color={Colors.primary} />
        <Text style={styles.loadingText}>Requesting camera permission...</Text>
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <MaterialIcons name="camera-enhance" size={80} color={Colors.error} />
        <Text style={styles.permissionTitle}>Camera Access Denied</Text>
        <Text style={styles.permissionText}>
          Please enable camera and microphone permissions in your device settings to use
          the camera app.
        </Text>
        <TouchableOpacity style={styles.permissionButton} onPress={handleRequestPermission}>
          <MaterialIcons name="refresh" size={20} color={Colors.text} />
          <Text style={styles.permissionButtonText}>Try Again</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (capturedPhoto) {
    return (
      <PhotoPreview
        uri={capturedPhoto}
        type={capturedMediaType}
        onRetake={handleRetake}
        onSave={handleSave}
      />
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />
      <CameraView
        ref={cameraRef}
        style={StyleSheet.absoluteFillObject}
        facing={cameraType}
        flash={flashMode}
        mode={mode}
      />
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View style={styles.headerIcon}>
            <MaterialIcons
              name={mode === 'photo' ? 'photo-camera' : 'videocam'}
              size={28}
              color={Colors.text}
            />
          </View>
          <View>
            <Text style={styles.headerTitle}>
              {mode === 'photo' ? 'Photo Camera' : 'Video Camera'}
            </Text>
            <Text style={styles.headerSubtitle}>
              {isRecording ? 'Recording...' : 'Ready to capture'}
            </Text>
          </View>
        </View>
      </View>
      <CameraControls
        onCapture={handleCapture}
        onFlip={handleFlip}
        onFlashToggle={handleFlashToggle}
        onModeToggle={handleModeToggle}
        flashMode={flashMode}
        cameraType={cameraType}
        mode={mode}
        isRecording={isRecording}
        recordingTime={recordingTime}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 24,
  },
  loadingText: {
    fontSize: 18,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  permissionContainer: {
    flex: 1,
    backgroundColor: Colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 24,
  },
  permissionTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
    textAlign: 'center',
  },
  permissionText: {
    fontSize: 16,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  permissionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.primary,
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 12,
    gap: 8,
    marginTop: 8,
  },
  permissionButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  header: {
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingBottom: 20,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0.9,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: Colors.text,
  },
  headerSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
});
