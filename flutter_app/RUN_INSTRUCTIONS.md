# How to Run the Flutter App

## Prerequisites

1. **Backend must be running** (see main QUICK_START.md)
2. **Flutter dependencies installed**: `flutter pub get` ✅ (already done)

## Step 1: Start the Backend Server

In a separate terminal:
```bash
cd backend
npm start
```

The backend should be running on `http://localhost:3000`

## Step 2: Configure API URL

**Important**: The API URL depends on which device you're running on:

### For Android Emulator:
Edit `lib/providers/task_provider.dart` and change:
```dart
defaultValue: 'http://10.0.2.2:3000', // Android emulator uses 10.0.2.2 instead of localhost
```

### For Physical Android Device:
1. Find your computer's IP address:
   - Windows: Run `ipconfig` in terminal, look for IPv4 Address
   - Example: `192.168.1.100`
2. Edit `lib/providers/task_provider.dart`:
```dart
defaultValue: 'http://192.168.1.100:3000', // Replace with your actual IP
```

### For Windows Desktop / Web / iOS Simulator:
Use `http://localhost:3000` (default, no changes needed)

## Step 3: Run the App

### Option 1: Run on Android Device/Emulator
```bash
cd flutter_app
flutter run
```
Or specify device:
```bash
flutter run -d 10BF5T1LU90043G  # Your Android device ID
```

### Option 2: Run on Windows Desktop
```bash
flutter run -d windows
```

### Option 3: Run on Web (Chrome)
```bash
flutter run -d chrome
```

### Option 4: Run on Web (Edge)
```bash
flutter run -d edge
```

## Troubleshooting

### "Connection refused" or "Network error"
- Make sure backend is running: `http://localhost:3000/health`
- Check API URL in `lib/providers/task_provider.dart`
- For Android emulator, use `http://10.0.2.2:3000`
- For physical device, use your computer's IP address

### "No devices found"
- Run `flutter devices` to see available devices
- For Android: Enable USB debugging on your phone
- For emulator: Start an Android emulator from Android Studio

### App crashes on startup
- Check backend is running
- Verify API URL is correct
- Check Flutter logs: `flutter run --verbose`

## Quick Test

1. Backend running ✅
2. API URL configured ✅
3. Run: `flutter run`
4. Click the + button to create a task
5. Enter: "Urgent: Schedule safety meeting with John Smith on 12/25/2024"
6. Should auto-classify as Safety category, High priority!

