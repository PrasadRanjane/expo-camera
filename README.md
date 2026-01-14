# Camera App Component

A professional, feature-rich camera app for React Native using Expo. Features photo capture, video recording, flash control, camera switching, and a modern UI.

## Features

- ✅ **Photo Capture** - Take high-quality photos with customizable settings
- ✅ **Video Recording** - Record videos with audio support
- ✅ **Flash Control** - Toggle flash modes (Off, On, Auto)
- ✅ **Camera Switching** - Switch between front and back cameras
- ✅ **Mode Toggle** - Switch between photo and video modes
- ✅ **Modern UI** - Beautiful dark theme with smooth animations
- ✅ **Permission Handling** - Graceful camera and microphone permission requests
- ✅ **Recording Timer** - Visual timer during video recording
- ✅ **Photo Preview** - Preview captured photos with retake and save options
- ✅ **Visual Feedback** - Clear indicators for recording state and camera mode

## Installation in Expo Snack

1. Copy all files to your Snack
2. Dependencies will be automatically installed:
   - `expo-camera` (camera functionality)
   - `expo-av` (video recording support)
   - `@expo/vector-icons` (icons)
3. Run!

## Usage

### Basic Camera Setup

```tsx
import { CameraView, useCameraPermissions, CameraType, FlashMode } from 'expo-camera';

const [permission, requestPermission] = useCameraPermissions();
const [cameraType, setCameraType] = useState<CameraType>('back');
const [flashMode, setFlashMode] = useState<FlashMode>('off');

useEffect(() => {
  if (permission === null) {
    requestPermission();
  }
}, [permission, requestPermission]);

return (
  <CameraView
    style={StyleSheet.absoluteFillObject}
    facing={cameraType}
    flash={flashMode}
    mode="photo"
  />
);
```

### Taking a Photo

```tsx
const cameraRef = useRef<CameraView>(null);

const handleCapture = async () => {
  if (!cameraRef.current) return;
  
  const photo = await cameraRef.current.takePictureAsync({
    quality: 0.8,
    base64: false,
  });
  
  if (photo) {
    console.log('Photo URI:', photo.uri);
  }
};

<CameraView ref={cameraRef} ... />
```

### Recording Video

```tsx
const [isRecording, setIsRecording] = useState(false);

const handleRecord = async () => {
  if (!isRecording) {
    setIsRecording(true);
    await cameraRef.current.recordAsync({
      quality: '720p',
      maxDuration: 60,
    });
  } else {
    cameraRef.current.stopRecording();
    setIsRecording(false);
  }
};
```

## Features Breakdown

### Camera Controls
- **Mode Toggle**: Switch between photo and video modes
- **Flash Control**: Cycle through Off → On → Auto
- **Camera Flip**: Switch between front and back cameras
- **Capture Button**: Large, accessible capture button with visual feedback

### Photo Mode
- High-quality photo capture
- Flash control (Off, On, Auto)
- Front/back camera switching
- Photo preview with retake option

### Video Mode
- Video recording with audio
- Recording timer display
- Visual recording indicator
- Stop recording functionality

### Permission Handling
- Automatic permission requests
- Clear error messages
- Settings redirect
- Retry functionality

## Color Scheme

- **Primary**: #6366f1 (Indigo)
- **Secondary**: #10b981 (Emerald)
- **Background**: #0f172a (Dark Slate)
- **Surface**: #1e293b (Slate)
- **Text**: #f1f5f9 (Light Slate)
- **Recording**: #ef4444 (Red)

## Platform Support

- ✅ iOS
- ✅ Android
- ⚠️ Web (limited support)

## Permissions

The app requires camera and microphone permissions to function. Permissions are requested automatically on first launch.

### iOS
Add to `app.json`:
```json
{
  "ios": {
    "infoPlist": {
      "NSCameraUsageDescription": "This app needs access to your camera to take photos and record videos.",
      "NSMicrophoneUsageDescription": "This app needs access to your microphone to record videos with audio."
    }
  }
}
```

### Android
Add to `app.json`:
```json
{
  "android": {
    "permissions": [
      "CAMERA",
      "RECORD_AUDIO"
    ]
  }
}
```

## Component Structure

```
expo-camera/
├── App.tsx                 # Main app component
├── components/
│   ├── CameraControls.tsx  # Camera control buttons
│   └── PhotoPreview.tsx    # Photo preview screen
├── constants/
│   └── Colors.ts           # Color definitions
├── package.json
├── app.json
└── README.md
```

## Use Cases

- **Social Media Apps**: Photo and video capture for posts
- **Document Scanning**: Capture documents with camera
- **ID Verification**: Capture ID photos for verification
- **Profile Pictures**: Take profile photos with front camera
- **Video Messages**: Record short video messages
- **Product Photography**: Capture product images

## Example Snack

See `App.tsx` for complete implementation with all features.

## License

Free to use in your projects!
