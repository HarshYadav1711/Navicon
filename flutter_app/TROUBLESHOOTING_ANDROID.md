# Troubleshooting Android Device Connection

## Issue: "No supported devices connected" when device is detected

If `flutter devices` shows your Android device but `flutter run` says "No supported devices connected", try these solutions:

## Solution 1: Explicitly Specify Device ID

Instead of just `flutter run`, use:
```bash
flutter run -d 10BF5T1LU90043G
```

## Solution 2: Check USB Debugging

1. On your Android device, go to **Settings** → **About Phone**
2. Tap **Build Number** 7 times to enable Developer Options
3. Go back to **Settings** → **Developer Options**
4. Enable **USB Debugging**
5. Connect device via USB
6. When prompted on device, tap **Allow USB Debugging**

## Solution 3: Restart ADB Server

If ADB is in your PATH:
```bash
adb kill-server
adb start-server
adb devices
```

If ADB is not in PATH, use full path:
```bash
C:\Users\harsh\AppData\Local\Android\sdk\platform-tools\adb.exe kill-server
C:\Users\harsh\AppData\Local\Android\sdk\platform-tools\adb.exe start-server
C:\Users\harsh\AppData\Local\Android\sdk\platform-tools\adb.exe devices
```

## Solution 4: Try Different USB Connection Mode

On your Android device:
1. When connected, pull down notification panel
2. Tap "USB" or "Charging this device"
3. Select **File Transfer** or **MTP** mode
4. Try `flutter devices` again

## Solution 5: Use Wireless Debugging (Android 11+)

1. On device: **Settings** → **Developer Options** → **Wireless debugging**
2. Enable **Wireless debugging**
3. Tap **Pair device with pairing code**
4. Note the IP address and port
5. In terminal:
```bash
adb pair <IP>:<PORT>
```
6. Then connect:
```bash
adb connect <IP>:<PORT>
```

## Solution 6: Rebuild Android Project

```bash
cd flutter_app
flutter clean
flutter pub get
flutter run -d 10BF5T1LU90043G
```

## Solution 7: Check Android SDK Path

Verify Flutter can find Android SDK:
```bash
flutter doctor -v
```

If Android SDK path is wrong, set environment variable:
```powershell
$env:ANDROID_HOME = "C:\Users\harsh\AppData\Local\Android\sdk"
```

## Solution 8: Accept Android Licenses

```bash
flutter doctor --android-licenses
```
Accept all licenses when prompted.

## Solution 9: Try Building APK First

Build the APK to verify Android setup works:
```bash
cd flutter_app
flutter build apk --debug
```

If this works, then try running:
```bash
flutter install -d 10BF5T1LU90043G
flutter run -d 10BF5T1LU90043G
```

## Solution 10: Check Device Compatibility

Your device shows: `android-arm64 • Android 15 (API 35)`

Make sure your `android/app/build.gradle.kts` has:
```kotlin
minSdk = 21  // or higher
targetSdk = 35  // or your Android version
```

## Quick Test Commands

```bash
# 1. Check devices
flutter devices

# 2. Check Flutter setup
flutter doctor

# 3. Try running with verbose output
flutter run -d 10BF5T1LU90043G --verbose

# 4. If that fails, try building first
flutter build apk --debug -d 10BF5T1LU90043G
```

## Alternative: Use Chrome/Web Instead

If Android continues to have issues, you can test the app in Chrome:
```bash
cd flutter_app
flutter run -d chrome
```

Then change API URL in `lib/providers/task_provider.dart` to:
```dart
const baseUrl = 'http://localhost:3000';
```

## Still Not Working?

1. Restart your computer
2. Unplug and replug USB cable
3. Try a different USB cable
4. Try a different USB port
5. Restart both your computer and Android device

